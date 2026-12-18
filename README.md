# Akwaba Info

Site éditorial Afrique et monde — React, Vite, TypeScript et Supabase.

## Développement local

Prérequis : Node.js et npm. Installer les dépendances avec `npm install` (ou `npm ci` si le fichier de verrouillage est présent et à jour).

Configurer les variables nécessaires selon `.env.example`. Ne jamais committer de secrets ni exposer de clés privées dans le bundle navigateur. La configuration Gemini doit être examinée avant toute utilisation en production.

```sh
npm run dev
npm run lint
npm run build
npm run preview
```

Le lint inclut la vérification TypeScript. La compilation et le lint ne remplacent pas les tests fonctionnels.

## Contrôles avant mise en production

- Vérifier les articles, catégories, sources, images, vidéos et liens sur mobile et ordinateur.
- Vérifier les droits administrateur et les politiques Supabase, ainsi que les migrations nécessaires avant leur application.
- Vérifier la newsletter Brevo : inscription, désinscription, consentement et envoi de test sans diffusion massive.
- Vérifier les paiements en environnement de test, sans transaction réelle.
- Vérifier les métadonnées SEO, URL canoniques, sitemap, robots.txt et données structurées des articles.
- Confirmer la configuration du serveur et de l’hébergement, puis prévoir une sauvegarde et un retour arrière.
- Vérifier séparément la publication horaire et la diffusion sociale ; ne pas assimiler un commit à une publication effective.

## Maintenance

Travailler sur une branche dédiée, documenter les changements, exécuter les validations disponibles et ouvrir une demande de fusion. Ne pas déployer ni engager de dépense sans autorisation applicable.

## Projet AI Studio d’origine

https://ai.studio/apps/bf67b5c3-da91-4787-abd5-2712b9ee1719
