# Rapport de maintenance du 6 décembre 2026

Périmètre : **feature/editorial-automation**, base de départ `953be52`. Inspection statique du code et tests locaux ; aucune connexion à une base de production, aucune migration, aucun paiement, aucun envoi, aucune publication ou intégration vidéo nouvelle. Pas de modification de main ni de fusion.

## Audit et corrections

| Surface | Constat et correction sur la branche | À valider séparément |
|---|---|---|
| Accueil et rubriques | Suppression du sondage fictif, des taux de change figés, du bandeau d'actualité par défaut non actualisé et des liens sociaux génériques. Filtre public uniforme pour statut et échéance, même lorsque l'administrateur consulte le site. | Qualité/actualité des données en base et états vides en conditions réelles. |
| Articles et histoire | Cinq textes anciens, dont une alerte d'électricité à vérifier, et trois événements non marqués publiés déplacés sans modification de leur texte dans docs/editorial/a-verifier. Ils ne sont plus importés par le frontend. Les articles déjà explicitement marqués publiés dans le dépôt sont conservés, sans nouvelle validation de leurs faits ni preuve de publication en production. | Déduplication avec la base réelle et validation humaine des huit articles déjà marqués publiés. Les brouillons du dépôt public ne sont pas confidentiels. |
| À propos / rédaction | Texte de mission déjà prévu rendu accessible en l'absence de réglage ; retrait des biographies, photos et profils de démonstration. | Identité, équipe, biographie et coordonnées éditoriales officielles. |
| Web TV | Chargement de la liste pour les visiteurs, mais affichage seulement d'IDs explicitement approuvés et publiquement vérifiés (liste vide). Validation stricte du domaine et du format YouTube, ouverture externe volontaire, pas d'iframe automatique ou de faux article vidéo. | URL de chaîne officielle, vidéo publique, source, droits, date et accord explicite de Mohamed Lamine Diakité. Ne pas considérer un ID valide comme preuve de droits ou de disponibilité. |
| Contact | Étiquettes associées aux champs, adresse de réponse incluse dans le message, remontée d'erreur de la base avant message de succès. Coordonnées par défaut fictives retirées de l'interface. | Adresse officielle, table support_messages et politiques d'insertion / lecture en préproduction. Les anciens paramètres en base ne sont pas modifiés. |
| Mentions légales / confidentialité | Entrée Mentions légales accessible depuis le pied de page, indiquant les renseignements manquants; contrôle du consentement réouvrable. | Identité juridique de l'éditeur, directeur de publication, hébergeur, traitements, durées, prestataires, politique de correction, validation juridique. Textes existants de confidentialité/CGU génériques : pas de certification de conformité. |
| SEO | URL d'article avec slug, restauration au rechargement et retour historique, métadonnées HTML actualisées côté client, lien canonique, retrait de l'annonce d'un sitemap absent. | Rendu serveur ou pré-rendu pour les robots sociaux, sitemap issu de l'inventaire public réel et vérification des URLs après autorisation. Pas de claim de référencement effectif. |
| Accessibilité / mobile | Lien d'évitement, commandes clavier du pied de page, noms accessibles pour les liens sociaux et labels du contact. | Test visuel mobile/desktop, contrastes, navigation clavier de tous les éléments, réduction des animations et audit WCAG complet. Pas d'application mobile native identifiée. |
| Admin | Nouveaux textes brouillons par défaut ; confirmation de validation humaine avant passage au statut publié ; retrait de l'import de démo dans le Cloud et du cache local des contenus/admin. Détection admin limitée à l'adresse déjà présente dans les politiques SQL du dépôt et email confirmé. | Rôles réellement déployés, connexion, session, autorisations serveur et test d'enregistrement avec base de préproduction. L'adresse Hostinger n'est pas supposée être l'adresse d'admin Supabase. |
| Dons / publicité | Vérification URL HTTPS sans identifiants intégrés; Revolut ajouté aux réglages par défaut ; aucun faux lien ou transaction anonyme créée, redirection jamais considérée comme paiement confirmé. Publicité reste désactivée. | Liens/compte commerçant Wave, Orange Money, PayPal et Revolut, montant et devise effectivement transmis, webhooks signés, CMP validée. Aucun moyen déclaré opérationnel. |
| CI / sécurité | Workflow limité à la branche et en lecture seule, plus d'audit fix auto-committé ; tests ajoutés. Dépendances Firebase/GenAI/Express inutilisées retirées, injection Gemini côté client supprimée. Mode développement isolé par défaut. | Sécurité du schéma réel, audit des dépendances restantes, performances du bundle. |

## Tests réalisés

- Installation verrouillée avec npm ci --ignore-scripts --no-audit --no-fund, Node 24.22.3.
- npm test : quatre groupes de tests pour visibilité, URL YouTube, liens sociaux/HTTPS et URL d'article sans jeton.
- npm run lint : commande ESLint + TypeScript réussie. La configuration ESLint existante vise les règles Firebase, pas une analyse React exhaustive.
- npm run build : compilation réussie ; avertissements gray-matter (eval) et bundle JS supérieur à 500 ko. Contrôle du bundle : ancienne alerte et son URL YouTube absentes ; texte historique existant présent.
- npm audit : initialement 8 vulnérabilités dont 4 élevées et 0 critiques. Après retrait Firebase/GenAI : 4 dont 0 élevée, 0 critique (3 modérées, 1 faible). Après retrait d'Express et de dotenv inutilisés : 3 vulnérabilités (2 modérées, 1 faible, aucune élevée ni critique).
- Test navigateur local préparé, mais non exécuté jusqu'au rendu : lanceur Chromium présent, binaire absent. Aucun test responsive ou de navigation dans le navigateur ne peut être revendiqué.
- Tests Supabase, droits, newsletter, paiements, publication et disponibilité vidéo non exécutés ; aucun appel réel à ces services.

## Risques qui bloquent la mise en service

Le code SQL d'initialisation utilise plusieurs identifiants camelCase non quotés que PostgreSQL replie en minuscules ; les appels JS utilisent du camelCase. La migration existante mélange elle aussi les deux conventions. Inspecter le schéma effectif dans un environnement isolé avant toute correction SQL ; les politiques de lecture des événements, de gestion des profils (y compris insertion), d'accès direct aux contenus premium, d'envoi newsletter et de publication ne sont pas démontrées. Le frontend ne remplace jamais les RLS. Ne pas exécuter les anciens scripts sur le site réel. Le fichier login-standalone.html est un ancien point d'entrée indépendant à revoir avant éventuelle utilisation. Le client utilise une configuration publique en production ; vérifier que la clé est exclusivement anon/publishable.

## À fournir / valider par le propriétaire
- Accès Hostinger via le compte diakitemohamedlamineetudiant@gmail.com uniquement, par connexion sécurisée (jamais de mot de passe ni d'OTP en conversation).
- URL et clé publique d'un projet Supabase de préproduction via configuration sécurisée, schéma et rôles serveur.
- URLs officielles Facebook/YouTube et coordonnées de rédaction, identité de l'éditeur/hébergeur, modalités de dons et CMP.
- Accord explicite pour chaque contenu ou vidéo à publier ; le workflow éditorial actuel ne donne aucune autorisation automatique de publication.

## Validation distante
Le commit de code `a2394a1faf4bb96a63d84e2350bb42fd4c483088` a été confirmé sur la branche autorisée. Le workflow de validation (sans déploiement) n°34 a terminé avec succès : https://github.com/Akwabanews/Akwaba-afrique-monde/actions/runs/47640737380.
