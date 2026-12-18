import { useState } from 'react';
import type { Article } from '../types';
import { AFRICAN_COUNTRIES, countryName } from '../lib/african-countries';
import { articlesForCountry } from '../lib/country-articles';

export default function CountryNews({ articles, onArticleClick }: { articles: readonly Article[]; onArticleClick: (article: Article) => void }) {
  const [country, setCountry] = useState('');
  const results = articlesForCountry(articles, country);
  const countries = [...AFRICAN_COUNTRIES].sort((a,b) => a[1].localeCompare(b[1], 'fr'));
  return <section aria-labelledby="country-news-heading" className="space-y-4">
    <h2 id="country-news-heading" className="text-xl font-bold">Akwaba Afrique</h2>
    <label htmlFor="country-news-select" className="block font-medium">Choisir un pays</label>
    <select id="country-news-select" value={country} onChange={event => setCountry(event.target.value)} className="w-full rounded border border-slate-400 bg-transparent p-2">
      <option value="">Sélectionner un pays</option>
      {countries.map(([code,name]) => <option key={code} value={code}>{name}</option>)}
    </select>
    {country && <div aria-live="polite">
      <h3 className="font-semibold">{countryName(country)}</h3>
      {results.length === 0 ? <p>Aucun article publié pour ce pays actuellement.</p> :
        <ul className="space-y-3">{results.map(article => <li key={article.id}>
          <button type="button" className="text-left font-medium underline" onClick={() => onArticleClick(article)}>{article.title}</button>
          <p className="text-sm">{article.excerpt}</p>
        </li>)}</ul>}
    </div>}
  </section>;
}
