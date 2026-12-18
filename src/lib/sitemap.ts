import type { Article } from '../types';

const SITE = 'https://akwaba-infos.fr/';
const escapeXml = (value: string): string => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
}[char] || char));

export function generateSitemap(articles: readonly Article[], now = new Date()): string {
  const urls = new Set<string>([SITE]);
  for (const article of articles) {
    if (article.status !== 'published' || !article.id) continue;
    if (article.scheduledAt) {
      const scheduled = Date.parse(article.scheduledAt);
      if (!Number.isFinite(scheduled) || scheduled > now.getTime()) continue;
    }
    const url = new URL(SITE);
    url.searchParams.set('article', article.id);
    urls.add(url.toString());
  }
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Array.from(urls, url => '  <url><loc>' + escapeXml(url) + '</loc></url>').join('\n') +
    '\n</urlset>\n';
}
