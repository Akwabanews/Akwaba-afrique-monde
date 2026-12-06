import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, basename } from 'node:path';
import matter from 'gray-matter';

const origin = 'https://akwaba-infos.fr/';
export function sitemap(entries, now = Date.now()) {
  const urls = new Set([origin]);
  for (const { slug, status, scheduledAt } of entries) {
    if (status !== 'published' || !slug || (scheduledAt && !(Date.parse(scheduledAt) <= now))) continue;
    const url = new URL(origin);
    url.searchParams.set('article', slug);
    urls.add(url.href);
  }
  const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...urls].sort().map(url => '  <url><loc>' + escape(url) + '</loc></url>').join('\n') + '\n</urlset>\n';
}

async function scan(dir) {
  const files = await readdir(dir, { withFileTypes: true });
  const entries = [];
  for (const file of files) {
    const path = join(dir, file.name);
    if (file.isDirectory()) entries.push(...await scan(path));
    else if (file.name.endsWith('.md')) {
      const { data } = matter(await readFile(path, 'utf8'));
      entries.push({ slug: basename(file.name, '.md'), status: data.status, scheduledAt: data.scheduledAt });
    }
  }
  return entries;
}
await mkdir('dist', { recursive: true });
await writeFile('dist/sitemap.xml', sitemap(await scan('src/articles')), 'utf8');
