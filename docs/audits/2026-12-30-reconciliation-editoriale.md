# Réconciliation éditoriale — 30 décembre 2026

## Périmètre
- `main` : `ec43235861b61a41d06c3528005c1a73ac743074`.
- `feature/editorial-automation` : `79109486ff84fed72e85f600af7bb0f65f9026b2`.
- Ancêtre commun : `60aaa977872c78b0e85f731bc744154e5df0124e`.
- Nouvelle branche de réconciliation isolée ; aucune fusion vers `main`, aucun déploiement, aucune écriture en base ou distribution sociale.

## Décisions
- Conserver tous les fichiers exclusivement modifiés sur `main` (42), le portrait, la biographie et l'identifiant du fondateur, les événements récents, les versions verrouillées de toutes les dépendances conservées. Suppression de quatre dépendances directes devenues inutilisées (Firebase, GenAI, dotenv, Express), comme sur la branche de maintenance ; aucun paquet restant n’a changé de version.
- Réintégrer les protections de publication (statut explicite, source, crédit, URL HTTPS, séparation du développement et de la production), les liens canoniques, les sitemaps et les tests.
- Réintégrer les archives historiques hors du code chargé : déplacer huit fichiers anciens en conservant la version la plus récente de `main` (trois brouillons explicites, cinq sans statut explicite, dont des événements anciens). La version précédente de l'application pouvait afficher ceux sans statut. Vérifier tout retrait éventuel sur le site en production individuellement ; aucun contenu du CMS n'est modifié ici.
- Conserver l'article pédagogique supplémentaire en brouillon, en attente de vérification éditoriale et des métadonnées de source. Aucun article actuel explicitement publié sur `main` n'est rétrogradé.
- Garder le workflow de validation sans écriture de dépendances, secret éditorial, lecture/écriture en base réelle ou déploiement. La liste des vidéos approuvées reste vide jusqu'à vérification documentée des droits et de l'identité des vidéos.
- La migration SQL de garde de publication nécessite des tests de schéma et de préproduction avant application ; elle n'a pas été exécutée.

## Vérifications locales
- Installation des 489 paquets selon le verrouillage (sans scripts d'installation).
- `npm run lint` : succès (ESLint et TypeScript).
- `npm test` : 7/7 réussis.
- `npm run build` : succès ; avertissements non bloquants sur gray-matter (eval) et taille du bundle.
- Les deux sitemaps XML sont valides et sans doublon : 21 URL (accueil et 20 articles du dépôt), 0 actualité locale des dernières 48 heures. Les données de la base réelle n'ont pas été utilisées.
- Audit npm des dépendances de production : 8 alertes avant nettoyage (4 élevées, 3 modérées, 1 faible), puis 3 après nettoyage (0 élevée, 0 critique, 2 modérées, 1 faible). Les alertes résiduelles concernent notamment la typographie Tailwind/postcss-selector-parser et esbuild ; ne pas appliquer un changement majeur sans validation.
- Le comportement du CMS, l'indexation Google et les publications sociales ne sont pas validés par ces tests.
