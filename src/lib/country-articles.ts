import type { Article } from '../types';
import { countryName } from './african-countries';

export function articlesForCountry(articles: readonly Article[], code: string, now = new Date()): Article[] {
  const normalized = code.toUpperCase();
  if (!countryName(normalized)) return [];
  return articles.filter(article => {
    if (article.status !== 'published' || !article.countryCodes?.includes(normalized)) return false;
    if (!article.scheduledAt) return true;
    const scheduled = Date.parse(article.scheduledAt);
    return Number.isFinite(scheduled) && scheduled <= now.getTime();
  }).sort((a,b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
}
