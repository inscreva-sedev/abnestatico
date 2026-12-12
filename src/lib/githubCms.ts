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

function normalizeCfg(cfg: GitHubConfig): GitHubConfig {
  return {
    owner: cfg.owner.trim(),
    repo: cfg.repo.trim(),
    branch: cfg.branch.trim() || 'main',
    token: cfg.token.trim(),
  };
}

function formatGitHubError(status: number, bodyText: string, context: string): string {
  if (status === 401) {
    return 'Token GitHub inválido ou expirado (401). Gere um novo Token no GitHub.';
  }
  if (status === 403) {
    return 'Sem permissão de escrita neste repositório (403). No GitHub, confirme que o Token tem permissão "Contents: Read and write" (ou scope "repo").';
  }
  if (status === 404) {
    return `Repositório ou caminho não encontrado (${context}, 404). Verifique Conta, Repositório e Branch.`;
  }
  if (status === 409) {
    return 'Conflito de versão no GitHub (409). Recarregue a página e tente publicar novamente.';
  }
  return `Erro GitHub (${status}) em ${context}: ${bodyText}`;
}

export async function testGitHubConnection(rawCfg: GitHubConfig): Promise<string> {
  const cfg = normalizeCfg(rawCfg);
  if (!cfg.token) {
    throw new Error('Introduza primeiro o Personal Access Token do GitHub.');
  }
  const repoRes = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}`, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!repoRes.ok) {
    throw new Error(formatGitHubError(repoRes.status, await repoRes.text(), `${cfg.owner}/${cfg.repo}`));
  }
  const repoData = (await repoRes.json()) as {
    full_name?: string;
    permissions?: { push?: boolean };
  };
  if (repoData.permissions && !repoData.permissions.push) {
    throw new Error(`Acesso só de leitura ao repositório ${repoData.full_name}. O token precisa de permissão de escrita (Contents: Read and write).`);
  }

  const branchRes = await fetch(
    `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/branches/${encodeURIComponent(cfg.branch)}`,
    {
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        Accept: 'application/vnd.github+json',
      },
    }
  );
  if (!branchRes.ok) {
    throw new Error(formatGitHubError(branchRes.status, await branchRes.text(), `branch ${cfg.branch}`));
  }
  return `Ligação confirmada com escrita em ${cfg.owner}/${cfg.repo} (${cfg.branch}). Pronto para publicar!`;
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
    throw new Error(formatGitHubError(res.status, await res.text(), filePath));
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
    throw new Error(formatGitHubError(res.status, await res.text(), filePath));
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

export async function publishSiteContentToGitHub(
  rawCfg: GitHubConfig,
  content: SiteContent,
  pendingUploads: Record<string, PendingUpload>
): Promise<{ commitSha: string; publishedContent: SiteContent; uploadedCount: number }> {
  const cfg = normalizeCfg(rawCfg);
  if (!cfg.token) {
    throw new Error('Configure o Token de Acesso Pessoal do GitHub na aba "Publicar & Segurança".');
  }

  const serializedBefore = JSON.stringify(content);
  const usedUploads = Object.values(pendingUploads).filter((u) =>
    serializedBefore.includes(u.previewDataUrl)
  );

  const urlMap: Record<string, string> = {};
  for (const upload of usedUploads) {
    const isPdf = upload.targetPath.toLowerCase().endsWith('.pdf') || upload.mimeType === 'application/pdf';
    if (upload.sizeBytes && upload.sizeBytes > 25 * 1024 * 1024) {
      throw new Error(
        `O ficheiro "${upload.fileName || upload.publicUrl}" ultrapassa o limite de 25 MB do GitHub. Reduza o tamanho ou use um link externo (ex.: Google Drive).`
      );
    }
    await putGitHubFile(
      cfg,
      upload.targetPath,
      upload.base64Data,
      `CMS ABN: carregar ${isPdf ? 'PDF' : 'imagem'} ${upload.publicUrl}`
    );
    urlMap[upload.previewDataUrl] = upload.publicUrl;
  }

  const cleanContent = replaceDataUrlsInObject(content, urlMap) as SiteContent;
  const unresolved = findUnresolvedDataUrls(cleanContent);
  if (unresolved.length > 0) {
    throw new Error(
      `Existem ${unresolved.length} ficheiro(s) carregado(s) sem registo pendente (${unresolved.slice(0, 3).join(', ')}). Recarregue essa imagem/PDF antes de publicar.`
    );
  }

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
