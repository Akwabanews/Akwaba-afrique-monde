import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, basename } from 'node:path';
import matter from 'gray-matter';
import { entriesForSitemap, sitemap, newsSitemap } from './seo-sitemaps.mjs';

async function scan(dir) {
  const entries = [];
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.isDirectory()) entries.push(...await scan(path));
    else if (file.name.endsWith('.md')) {
      const { data } = matter(await readFile(path, 'utf8'));
      entries.push({ ...data, slug: basename(file.name, '.md') });
    }
  }
  return entries;
}
async function cloudEntries() {
  const config = process.env.SEO_USE_REPO_CONFIG === '1'
    ? JSON.parse(await readFile('supabase-config.json', 'utf8')) : {};
  const url = process.env.SEO_SUPABASE_URL || config.supabaseUrl;
  const key = process.env.SEO_SUPABASE_ANON_KEY || config.supabaseAnonKey;
  if (!url && !key) {
    if (process.env.SEO_REQUIRE_CLOUD === '1') throw Error('Production SEO requires public Supabase configuration.');
    console.warn('SEO: local-only sitemaps (no Supabase public configuration).');
    return [];
  }
  if (!url || !key || new URL(url).protocol !== 'https:') throw Error('Invalid public Supabase SEO configuration.');
  const endpoint = new URL('/rest/v1/articles', url);
  endpoint.searchParams.set('select', 'slug,title,date,status,scheduledAt:scheduledat');
  endpoint.searchParams.set('status', 'eq.published');
  endpoint.searchParams.set('order', 'slug.asc');
  const results = [];
  for (let offset=0;;offset+=500) {
    endpoint.searchParams.set('limit','500');
    endpoint.searchParams.set('offset',String(offset));
    const response = await fetch(endpoint, { headers:{ apikey:key, Authorization:'Bearer '+key }, signal:AbortSignal.timeout(20000) });
    if (!response.ok) throw Error('SEO: public Supabase read failed (HTTP '+response.status+').');
    const page = await response.json();
    if (!Array.isArray(page)) throw Error('SEO: unexpected Supabase response.');
    results.push(...page);
    if (page.length < 500) break;
  }
  return results;
}
const entries = entriesForSitemap(await scan('src/articles'), await cloudEntries());
await mkdir('dist', { recursive: true });
await Promise.all([
  writeFile('dist/sitemap.xml', sitemap(entries), 'utf8'),
  writeFile('dist/news-sitemap.xml', newsSitemap(entries), 'utf8')
]);
console.log('SEO: generated sitemaps from '+entries.length+' public articles.');
