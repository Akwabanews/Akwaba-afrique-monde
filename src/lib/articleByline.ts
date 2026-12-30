const collective = new Set([
  'équipe akwaba info', 'rédaction akwaba info', 'akwaba rédaction',
  'rédaction akwaba', 'akwaba info rédaction'
]);

export function articleByline<T extends { author?: string; authorRole?: string }>(article: T) {
  const name = (article.author ?? '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  if (name && !collective.has(name)) return article;
  return { ...article, author: 'Mohamed Lamine Diakité', authorRole: 'Fondateur et rédacteur en chef' };
}
