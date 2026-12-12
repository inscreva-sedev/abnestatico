import type { PendingUpload } from './ContentContext';
import type { SiteContent } from '@/types/siteContent';

function replaceDataUrlsInObject(
  value: unknown,
  urlMap: Record<string, string>
): unknown {
  if (typeof value === 'string') {
    return urlMap[value] || value;
  }
  if (Array.isArray(value)) {
    return value.map((v) => replaceDataUrlsInObject(v, urlMap));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceDataUrlsInObject(v, urlMap);
    }
    return out;
  }
  return value;
}

function findUnresolvedDataUrls(value: unknown, path = 'root'): string[] {
  if (typeof value === 'string') {
    return value.startsWith('data:') ? [path] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => findUnresolvedDataUrls(v, `${path}[${i}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => findUnresolvedDataUrls(v, `${path}.${k}`));
  }
  return [];
}

export async function publishSiteContentToMongo(
  content: SiteContent,
  pendingUploads: Record<string, PendingUpload>,
  adminPinHash: string
): Promise<{ publishedContent: SiteContent; uploadedCount: number; updatedAt: string }> {
  if (!adminPinHash) {
    throw new Error('Sessão de administrador inválida. Inicie sessão novamente.');
  }

  const serializedBefore = JSON.stringify(content);
  const usedUploads = Object.values(pendingUploads).filter((u) =>
    serializedBefore.includes(u.previewDataUrl)
  );

  const urlMap: Record<string, string> = {};
  for (const upload of usedUploads) {
    const res = await fetch('/api/files', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin-hash': adminPinHash,
      },
      body: JSON.stringify({
        fileName: upload.fileName || upload.id,
        mimeType: upload.mimeType || (upload.targetPath.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
        base64Data: upload.base64Data,
      }),
    });

    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      throw new Error(
        data.error || `Falha ao enviar "${upload.fileName || upload.id}" para o MongoDB.`
      );
    }
    urlMap[upload.previewDataUrl] = data.url;
  }

  const cleanContent = replaceDataUrlsInObject(content, urlMap) as SiteContent;
  const unresolved = findUnresolvedDataUrls(cleanContent);
  if (unresolved.length > 0) {
    throw new Error(
      `Existem ${unresolved.length} ficheiro(s) sem registo pendente (${unresolved.slice(0, 3).join(', ')}). Recarregue essa imagem/PDF antes de guardar.`
    );
  }

  const saveRes = await fetch('/api/content', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-pin-hash': adminPinHash,
    },
    body: JSON.stringify({ content: cleanContent }),
  });

  const saveData = (await saveRes.json()) as { ok?: boolean; updatedAt?: string; error?: string };
  if (!saveRes.ok || !saveData.ok) {
    throw new Error(saveData.error || 'Falha ao gravar alterações no MongoDB.');
  }

  return {
    publishedContent: cleanContent,
    uploadedCount: usedUploads.length,
    updatedAt: saveData.updatedAt || new Date().toISOString(),
  };
}
