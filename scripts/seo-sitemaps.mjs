const ORIGIN = 'https://akwaba-infos.fr/';
const xml = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const valid = (a, now) => a.status === 'published' && typeof a.slug === 'string' && a.slug.trim() && typeof a.title === 'string' && a.title.trim() && (!a.scheduledAt || Date.parse(a.scheduledAt) <= now);
const loc = a => new URL('/article/' + encodeURIComponent(a.slug), ORIGIN).href;
export function entriesForSitemap(local, cloud, now = Date.now()) {
  const merged = new Map(local.map(a => [a.slug, a]));
  for (const a of cloud) merged.set(a.slug, a);
  return [...merged.values()].filter(a => valid(a, now)).sort((a,b) => a.slug.localeCompare(b.slug));
}
export function sitemap(entries, now = Date.now()) {
  const urls = entriesForSitemap(entries, [], now).map(a => '  <url><loc>' + xml(loc(a)) + '</loc></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + ORIGIN + '</loc></url>\n' + urls.join('\n') + '\n</urlset>\n';
}
export function newsSitemap(entries, now = Date.now()) {
  const news = entriesForSitemap(entries, [], now).filter(a => {
    const date = Date.parse(a.date);
    return Number.isFinite(date) && date <= now && date >= now - 48*60*60*1000;
  }).sort((a,b) => Date.parse(b.date)-Date.parse(a.date)).slice(0,1000);
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' + news.map(a => '  <url><loc>' + xml(loc(a)) + '</loc><news:news><news:publication><news:name>Akwaba Info</news:name><news:language>fr</news:language></news:publication><news:publication_date>' + xml(a.date) + '</news:publication_date><news:title>' + xml(a.title) + '</news:title></news:news></url>').join('\n') + '\n</urlset>\n';
}
