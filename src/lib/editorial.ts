/** Public visibility is independent of administrator UI privileges. */
export function isPublicEntry(entry: { status?: string; scheduledAt?: string }, now = Date.now()): boolean {
  return entry.status === 'published' && (!entry.scheduledAt ||
    (Number.isFinite(Date.parse(entry.scheduledAt)) && Date.parse(entry.scheduledAt) <= now));
}

/** Reject placeholders, non-HTTPS URLs, credentials and unrelated hosts. */
export function httpsUrl(value?: string): URL | null {
  try {
    const url = new URL(value?.trim() || '');
    return url.protocol === 'https:' && !url.username && !url.password && !url.port ? url : null;
  } catch {
    return null;
  }
}

export function socialUrl(value: string | undefined, hosts: string[]): string | undefined {
  const url = httpsUrl(value);
  if (!url || !hosts.includes(url.hostname.toLowerCase()) || url.pathname === '/') return undefined;
  return url.href;
}

export function youtubeId(value?: string): string | null {
  const url = httpsUrl(value);
  if (!url) return null;
  const parts = url.pathname.split('/').filter(Boolean);
  let id: string | null = null;
  if (url.hostname === 'youtu.be' && parts.length === 1) id = parts[0];
  if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else if (parts.length === 2 && ['embed', 'shorts', 'live'].includes(parts[0])) id = parts[1];
  }
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

/**
 * Deliberately empty: an ID alone does not establish public availability,
 * editorial relevance, rights or owner approval. Add only after documented review.
 */
const APPROVED_VIDEO_IDS: ReadonlySet<string> = new Set();
export function approvedYoutubeId(value?: string): string | null {
  const id = youtubeId(value);
  return id && APPROVED_VIDEO_IDS.has(id) ? id : null;
}

export function articleUrl(base: string, slug: string): string {
  const url = new URL(base);
  url.search = '';
  url.hash = '';
  url.pathname = '/article/' + encodeURIComponent(slug);
  return url.href;
}

/** Accept the legacy query URL and the clean public article URL. */
export function articleSlugFromUrl(value: string): string | null {
  const url = new URL(value);
  const match = /^\/article\/([^/]+)\/?$/.exec(url.pathname);
  if (match) { try { return decodeURIComponent(match[1]); } catch { return null; } }
  return url.pathname === '/' ? url.searchParams.get('article') : null;
}
