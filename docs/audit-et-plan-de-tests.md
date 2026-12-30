# Audit technique et plan de tests — Akwaba Info

Date : 2026-12-05
Branche : feature/editorial-automation
Hébergement : non identifié ; ne pas présumer du fournisseur ni du mode de déploiement.
Production : hors périmètre ; aucune fusion, migration ou publication réelle.

## Règle éditoriale confirmée

Les sujets ordinaires, vérifiés, sourcés et de faible risque peuvent relever de l'autorisation éditoriale permanente du responsable. Les sujets sensibles, incertains, controversés ou à conséquences graves exigent une revue humaine spécifique. Ne jamais prétendre à une validation personnelle inexistante. Aucun quota ne justifie une publication insuffisamment vérifiée. La branche de réconciliation n'autorise aucun déploiement ni aucune écriture en production.

## Constats du dépôt

- Application React 19 / Vite 6 / TypeScript avec client Supabase JS v2.
- Scripts disponibles : npm run lint (ESLint + TypeScript) et npm run build. Aucun script de tests unitaires dédié n'est défini.
- Le schéma articles comporte status (draft/published) et scheduledAt.
- La politique publique visible dans supabase_init.sql filtre status='published' sans vérifier scheduledAt. Il faut vérifier les politiques réellement déployées et préparer une migration RLS empêchant l'accès aux articles programmés avant échéance.
- Deux fonctions Supabase Edge existent pour la newsletter/Brevo ; aucun pipeline complet de collecte, vérification, rédaction, publication et diffusion sociale n'a été confirmé.
- public/robots.txt référence https://akwaba-infos.fr/sitemap.xml ; aucun sitemap n'a été trouvé dans public lors de l'audit.
- Aucun workflow GitHub Actions n'était présent dans l'arborescence inspectée initialement.
- Hébergeur, projet Supabase de test et processus de déploiement restent à identifier.

## Architecture cible

1. Collecte à partir d'une liste blanche de flux RSS et sources institutionnelles.
2. Normalisation : URL canonique, éditeur, date, titre et empreinte de déduplication.
3. Vérification : liens conservés, corroboration multi-source pour les faits non triviaux.
4. Rédaction originale avec sources visibles, date, auteur et historique des corrections.
5. Classification : prêt pour validation / à vérifier / bloqué.
6. Publication côté serveur uniquement, contrôle des droits, idempotence et journal d'audit.
7. Distribution Facebook/YouTube uniquement avec autorisations API valides et suivi des identifiants de publication.
8. Alerte après confirmation serveur uniquement, avec titre, URL, date et canal.
9. Mesure SEO, performance, erreurs, audience et revenus.

## Plan de tests

### Qualité logicielle
- npm ci
- npm run lint
- npm run build
- Corriger toutes les erreurs ; ne pas masquer les erreurs TypeScript.

### Éditorial
- Actualité culturelle locale sourcée et non polémique : candidate à la validation humaine.
- Annonce institutionnelle : vérifier la source primaire et la date.
- Accusation visant une personne : revue humaine.
- Élections, conflit, crise sanitaire, catastrophe : revue humaine.
- Sources divergentes ou rumeur : revue humaine, jamais auto-publication.
- Absence de source vérifiable : blocage.
- Doublon : aucune seconde publication.
- Correction : conserver l'ancienne version et tracer la correction.

### Sécurité et base de données
- Brouillon invisible au public.
- Article programmé inaccessible avant son heure, y compris via API directe.
- Article publié visible publiquement.
- Utilisateur non autorisé incapable de publier ou de modifier les réglages.
- Clés privées absentes du bundle navigateur et du dépôt.
- Webhooks de paiement vérifiés ; une redirection n'est jamais une preuve de paiement.

### Publication et alertes
- Tests dans un environnement isolé uniquement.
- Rejouer le même événement : un seul article et un seul post.
- Simuler panne Meta/Brevo : erreur journalisée et reprise sans doublon.
- Alerte seulement après confirmation serveur de publication.
- Vérifier liens, image, métadonnées SEO, URL canonique et données structurées.

### SEO et pages professionnelles
- Sitemap valide ne contenant que les URLs canoniques publiées.
- robots.txt cohérent.
- Open Graph et Twitter Cards cohérents.
- Données structurées Article/NewsArticle exactes.
- Pages À propos, Contact, mentions légales, confidentialité et politique de correction accessibles.
- Contrôles mobile, accessibilité et Core Web Vitals.

## Conditions préalables
- Identifier l'hébergeur, le dépôt relié et le mode de déploiement.
- Disposer d'un projet Supabase de test distinct.
- Valider les sources et seuils de corroboration.
- Configurer les secrets uniquement dans l'environnement serveur de test.
- Confirmer les comptes Meta/YouTube et leurs permissions.
- Configurer la CMP avant toute publicité destinée aux visiteurs de l'EEE.
- Valider les paiements par webhooks et ne pas exposer de RIB personnel dans le code.
- Valider tous les tests avant toute fusion ou mise en production.

## Limites d'autorisation
Aucun push vers main, aucune fusion, aucun déploiement, aucune migration Supabase exécutée, aucune publication Facebook/YouTube réelle et aucune dépense publicitaire dans le cadre de ce travail.
