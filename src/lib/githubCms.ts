import type { PendingUpload } from './ContentContext';
import type { SiteContent } from '@/types/siteContent';

export interface GitHubConfig {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export const GITHUB_CONFIG_STORAGE_KEY = 'abn_cms_github_cfg_v1';

export const DEFAULT_GITHUB_CONFIG: GitHubConfig = {
  owner: 'inscreva-sedev',
  repo: 'abnestatico',
  branch: 'main',
  token: '',
};

export async function hashPinSha256(pin: string): Promise<string> {
  const data = new TextEncoder().encode(pin);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

async function getFileSha(cfg: GitHubConfig, filePath: string): Promise<string | undefined> {
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${filePath}?ref=${encodeURIComponent(cfg.branch)}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (res.status === 404) return undefined;
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Erro ao consultar ${filePath}: ${res.status} ${errText}`);
  }
  const data = (await res.json()) as { sha?: string };
  return data.sha;
}

async function putGitHubFile(
  cfg: GitHubConfig,
  filePath: string,
  base64Content: string,
  message: string
): Promise<string> {
  const sha = await getFileSha(cfg, filePath);
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${filePath}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      content: base64Content,
      branch: cfg.branch,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Falha ao publicar ${filePath}: ${res.status} ${errText}`);
  }
  const data = (await res.json()) as { commit?: { sha?: string } };
  return data.commit?.sha || '';
}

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

export async function publishSiteContentToGitHub(
  cfg: GitHubConfig,
  content: SiteContent,
  pendingUploads: Record<string, PendingUpload>
): Promise<{ commitSha: string; publishedContent: SiteContent; uploadedCount: number }> {
  if (!cfg.token.trim()) {
    throw new Error('Configure o Token de Acesso Pessoal do GitHub na aba "Publicar & Segurança".');
  }

  const serializedBefore = JSON.stringify(content);
  const usedUploads = Object.values(pendingUploads).filter((u) =>
    serializedBefore.includes(u.previewDataUrl)
  );

  const urlMap: Record<string, string> = {};
  for (const upload of usedUploads) {
    await putGitHubFile(
      cfg,
      upload.targetPath,
      upload.base64Data,
      `CMS ABN: carregar imagem ${upload.publicUrl}`
    );
    urlMap[upload.previewDataUrl] = upload.publicUrl;
  }

  const cleanContent = replaceDataUrlsInObject(content, urlMap) as SiteContent;
  const jsonText = JSON.stringify(cleanContent, null, 2) + '\n';
  const commitSha = await putGitHubFile(
    cfg,
    'src/data/siteContent.json',
    utf8ToBase64(jsonText),
    'CMS ABN: atualização de conteúdo via dashboard /admin'
  );

  return {
    commitSha,
    publishedContent: cleanContent,
    uploadedCount: usedUploads.length,
  };
}
