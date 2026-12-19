export function getEmbedVideoUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

export function isDirectVideoFile(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(rawUrl.trim());
}

export function parseArticleDateMs(dateStr?: string): number {
  if (!dateStr) return 0;
  const trimmed = dateStr.trim();
  if (!trimmed) return 0;

  // ISO format: YYYY-MM-DD or full ISO
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    const ts = Date.parse(trimmed);
    return Number.isNaN(ts) ? 0 : ts;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmyMatch) {
    const [, day, month, year] = dmyMatch;
    const ts = Date.UTC(Number(year), Number(month) - 1, Number(day));
    return Number.isNaN(ts) ? 0 : ts;
  }

  const fallback = Date.parse(trimmed);
  return Number.isNaN(fallback) ? 0 : fallback;
}

export function sortArticlesChronologically<
  T extends { date?: string; createdAt?: number }
>(items: T[]): T[] {
  return items
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const dateDiff = parseArticleDateMs(b.item.date) - parseArticleDateMs(a.item.date);
      if (dateDiff !== 0) return dateDiff;

      const createdDiff = (b.item.createdAt ?? 0) - (a.item.createdAt ?? 0);
      if (createdDiff !== 0) return createdDiff;

      return a.idx - b.idx;
    })
    .map((entry) => entry.item);
}
