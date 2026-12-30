# Akwaba Info

Application React / Vite / TypeScript. Le dépôt contient les textes éditoriaux, l'interface d'administration et des scripts Supabase à relire.

## Maintenance locale (sans production)

1. Utiliser Node.js 22 ou supérieur.
2. `npm ci`
3. `npm test`, `npm run lint`, puis `npm run build`.
4. `npm run dev` pour une consultation locale. Sans configuration explicite, le mode développement utilise une adresse locale isolée, pas la base de production. Ne pas utiliser cette consultation pour valider un paiement, une inscription ou une publication réelle.
5. Pour les essais d'intégration, fournir une URL et une clé publique **de préproduction** dans `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` (fichier .env.local ignoré par Git). Ne pas y placer une clé service_role ou une clé privée.

La branche de maintenance est `feature/editorial-automation`. La branche isolée `feature/editorial-reconciliation` prépare la réconciliation avec `main` ; elle conserve les contenus récents et ne déclenche aucun déploiement. Ne pas fusionner ni déployer sans autorisation. Les projets Supabase, comptes sociaux, moyens de paiement et contenus doivent faire l'objet d'une validation séparée.

Les documents placés dans `docs/editorial/a-verifier/` sont hors du chargement de l'interface. Le dépôt étant public, ne pas y stocker des brouillons confidentiels. Les médias nécessitent une vérification documentée et l'approbation de Mohamed Lamine Diakité avant intégration. Les scripts SQL et les workflows ne doivent jamais être exécutés contre la production pour tester cette branche.
