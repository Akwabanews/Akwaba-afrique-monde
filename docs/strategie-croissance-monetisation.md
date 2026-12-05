# Plan de croissance et de monétisation — Akwaba Info

Domaine cible : https://akwaba-infos.fr
Objectif : développer une audience fidèle et diversifiée, puis convertir cette audience en revenus durables.
Statut : plan de préparation — aucune activation de service payant ni modification de production.

## 1. Principes non négociables

- Priorité à l'exactitude, à la traçabilité des sources et aux corrections.
- Pas de faux trafic, de clics rémunérés artificiels, de fermes à clics, de spam, de scraping agressif ou de duplication d'articles.
- Ne jamais promettre une indexation Google ou un revenu publicitaire garanti.
- Aucun script publicitaire ne doit être chargé avant la mise en place d'une gestion du consentement conforme aux exigences applicables en France/EEE.
- Les secrets publicitaires, Meta, paiement et Supabase restent dans les variables d'environnement ou les coffres de secrets, jamais dans le dépôt Git.
- Les dons ne sont confirmés qu'après retour vérifié du prestataire de paiement (webhook signé / vérification serveur).

## 2. Positionnement éditorial

Promesse : « L'actualité africaine et mondiale expliquée avec des faits, des sources et du contexte. »

Piliers :
1. Côte d'Ivoire et Afrique de l'Ouest.
2. Afrique : économie, institutions, société, culture, sciences et sport.
3. Monde : actualité internationale utile aux lecteurs africains et francophones.
4. Décryptages factuels, dossiers et formats pédagogiques.

Le volume de publication est une cible, jamais une obligation. Publier moins vaut mieux que publier une information insuffisamment vérifiée.

## 3. Distribution organique

- Site : URLs canoniques, maillage interne, pages de rubriques utiles, pages auteurs et archives propres.
- Google/Bing : sitemap XML, robots.txt, Search Console, Bing Webmaster Tools, données structurées Article/NewsArticle, suivi des erreurs d'exploration.
- Facebook : une publication originale par article important, lien vers l'article, visuel avec droits vérifiés, suivi de l'ID de publication et prévention des doublons.
- Instagram : carrousels de synthèse et visuels adaptés, publiés via les outils/API autorisés lorsque le compte et les permissions le permettent.
- WhatsApp : canal ou communauté opt-in, digest régulier, lien vers le site. Pas d'ajout de personnes sans consentement.
- Newsletter : résumé quotidien/hebdomadaire, double opt-in, désinscription effective et mesure des ouvertures/clics selon consentement.
- Vidéo courte : 30–60 secondes de résumé factuel, sous-titres et renvoi vers l'article.

Chaque canal doit apporter un format natif et une valeur propre. Éviter la publication identique en rafale.

## 4. Monétisation par étapes

### Étape A — revenus sans dépendre de la publicité
- Dons ponctuels avec montants suggérés en XOF et EUR, reçu uniquement après confirmation réelle du paiement.
- Soutien récurrent facultatif, clairement décrit et résiliable.
- Sponsoring direct de rubriques ou de dossiers, avec mention explicite « contenu sponsorisé ».
- Newsletter sponsorisée avec séparation nette entre rédaction et annonceur.

### Étape B — publicité programmatique
- Préparer les emplacements : haut de page, dans les articles après un bloc de contenu, colonne latérale et bas d'article.
- Intégrer Google AdSense seulement après approbation du site et obtention du Publisher ID et des Ad Unit IDs.
- Publier ads.txt à la racine uniquement avec les lignes exactes fournies par le compte AdSense.
- En France/EEE, choisir et configurer une CMP certifiée Google compatible TCF pour les publicités personnalisées ; ne pas contourner le consentement.
- Limiter la densité publicitaire, exclure les pages sensibles et surveiller Core Web Vitals.

### Étape C — offres premium (à tester plus tard)
- Newsletter approfondie, dossiers de fond, analyses et archives enrichies.
- Ne pas placer les informations de service public derrière un paywall.
- Tester le prix et la conversion avant tout déploiement large.

## 5. Parcours de conversion

Lecteur depuis moteur/réseau social → article utile → inscription newsletter facultative → retour régulier → soutien/don ou offre premium.

Indicateurs :
- utilisateurs et sessions organiques ;
- part des lecteurs revenant sous 7 et 30 jours ;
- inscriptions newsletter et taux de désinscription ;
- clics sortants depuis les réseaux vers le site ;
- revenus publicitaires nets / 1 000 sessions ;
- dons confirmés, montant moyen et taux de conversion ;
- revenus sponsorisés et récurrents ;
- Core Web Vitals, erreurs 404 et pages indexées.

## 6. Garde-fous techniques à implémenter

- Table de suivi des publications sociales avec contrainte d'unicité (article_id, platform).
- Journal des paiements avec états pending, succeeded, failed, refunded.
- Webhooks de paiement vérifiés côté serveur ; aucune confirmation depuis le navigateur.
- Secrets uniquement côté serveur.
- CMP et consentement enregistrés avec preuve et possibilité de retrait.
- Contrôles de sécurité RLS sur les articles, dons, transactions et abonnés.
- Journal d'audit des modifications éditoriales et des corrections.
- Alertes en cas d'échec de publication, paiement ou envoi newsletter.

## 7. Déploiement progressif

1. Audit et sauvegarde ; environnement de test.
2. Correction des risques de sécurité et de paiement.
3. SEO technique et analytics respectueux du consentement.
4. Distribution Facebook et newsletter avec déduplication.
5. CMP et intégration publicitaire en mode test.
6. Activation réelle après vérification des comptes, identifiants, conformité et tests.
7. Analyse mensuelle des revenus et ajustement des formats.

## 8. Informations externes nécessaires à l'activation réelle

- Compte AdSense approuvé, Publisher ID, unités publicitaires et configuration ads.txt.
- Choix et configuration de la CMP certifiée.
- Page Facebook administrée, application Meta et permissions de publication.
- Prestataire de paiement retenu, compte marchand vérifié et URLs/webhooks.
- Coordonnées de facturation et informations légales de l'éditeur.

Aucune clé privée ni aucun mot de passe ne doit être transmis dans un chat ou commité dans Git.
