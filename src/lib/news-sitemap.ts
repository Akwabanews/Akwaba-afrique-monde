import type { Article } from '../types';

const xml = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c] || c));

export function generateNewsSitemap(articles: readonly Article[], now = new Date()): string {
  const cutoff = now.getTime() - 48 * 60 * 60 * 1000;
  const seen = new Set<string>();
  const entries: string[] = [];
  for (const article of articles) {
    if (article.status !== 'published' || !article.id || !article.title.trim() || seen.has(article.id)) continue;
    const published = Date.parse(article.date);
    if (!Number.isFinite(published) || published < cutoff || published > now.getTime()) continue;
    if (article.scheduledAt) {
      const scheduled = Date.parse(article.scheduledAt);
      if (!Number.isFinite(scheduled) || scheduled > now.getTime()) continue;
    }
    const url = new URL('https://akwaba-infos.fr/');
    url.searchParams.set('article', article.id);
    seen.add(article.id);
    entries.push('<url><loc>' + xml(url.toString()) + '</loc><news:news><news:publication><news:name>Akwaba Info</news:name><news:language>fr</news:language></news:publication><news:publication_date>' + new Date(published).toISOString() + '</news:publication_date><news:title>' + xml(article.title) + '</news:title></news:news></url>');
    if (entries.length >= 1000) break;
  }
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' + entries.join('\n') + '\n</urlset>\n';
}
