# Informations techniques nécessaires à la mise en service

Cette fiche permet de reprendre le travail dès que le développeur ou l'hébergeur transmet les informations techniques. Ne jamais déposer de mot de passe, clé privée, jeton d'accès ou clé de service dans ce dépôt ou dans une conversation.

## 1. Hébergement et déploiement
- Nom de l'hébergeur et formule utilisée.
- URL du tableau de bord et personne disposant des droits d'administration.
- Méthode de déploiement actuelle : GitHub automatique, FTP, panneau d'hébergement ou autre.
- Branche GitHub effectivement déployée et procédure de retour arrière.
- Version de Node.js et commande de build attendues.
- Configuration DNS du domaine et certificat HTTPS (ne transmettre aucune clé privée).

## 2. Supabase
- Confirmation que le projet Supabase utilisé par le site est bien celui de production.
- URL publique du projet et identifiant du projet (jamais la clé service_role).
- Confirmation des tables, politiques RLS et fonctions Edge effectivement déployées.
- Possibilité de créer un environnement de préproduction pour tester les migrations.
- Liste des fonctions Edge déployées et leur version.

Les migrations présentes dans le dépôt sont des propositions à examiner et à tester en préproduction. Elles ne doivent pas être appliquées à la production sans sauvegarde et validation du schéma réel.

## 3. Publicités
- Identifiant éditeur AdSense (Publisher ID), sans mot de passe.
- État du compte et état d'approbation du domaine akwaba-infos.fr.
- Codes exacts des blocs publicitaires fournis par la régie et correspondance entre chaque code et son emplacement.
- Fichier ads.txt officiel fourni par la régie.
- CMP / gestion du consentement utilisée pour les visiteurs de l'EEE.
- Confirmation que les annonces peuvent être diffusées sur le domaine.

Aucun encart fictif ne doit être affiché. Un emplacement publicitaire reste masqué tant qu'un tag valide et autorisé n'est pas configuré.

## 4. Paiements et dons
Pour chaque moyen de paiement envisagé (PayPal, Wave, Orange Money, MTN, Moov, Stripe, Flutterwave ou Revolut) :
- Compte marchand ouvert et vérifié.
- Pays, devise et moyens de paiement réellement acceptés.
- URL de paiement ou documentation/API officielle du prestataire.
- URL de webhook / callback à enregistrer chez le prestataire.
- Paramètres de vérification de signature et procédure de remboursement.
- Confirmation des frais, délais de versement et conditions contractuelles.

Les secrets API et signatures doivent être ajoutés exclusivement dans le gestionnaire de secrets de l'hébergeur ou dans les secrets Supabase Edge Functions. Ils ne doivent jamais être communiqués dans le chat ni committés dans Git.

Un retour du navigateur après paiement ne prouve pas qu'un paiement a été encaissé. Le statut « payé » et l'activation Premium ne pourront être accordés qu'après vérification serveur-à-serveur auprès du prestataire.

## 5. Contrôles avant mise en production
- Sauvegarde vérifiée de la base de données.
- Tests des paiements en mode sandbox.
- Tests de refus, annulation, doublon de webhook et remboursement.
- Test de consentement publicitaire et de non-dépôt de traceurs avant consentement lorsque requis.
- Test mobile, accessibilité, performances et SEO.
- Validation écrite du responsable du site avant déploiement en production.

## État actuel
- Les encarts publicitaires fictifs ont été masqués dans l'interface.
- Les options de paiement par défaut restent désactivées tant qu'aucun compte ou lien marchand n'est configuré.
- Aucun paiement réel, compte publicitaire ou contrat de régie n'a été activé depuis le dépôt.
- La branche de travail est `feature/editorial-automation`; elle n'est pas déployée automatiquement par le workflow de validation.
