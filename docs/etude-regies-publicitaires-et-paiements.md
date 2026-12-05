# Étude de monétisation publicitaire — Akwaba Info

Date de vérification : 5 décembre 2026
Site : https://akwaba-infos.fr
Statut : étude préparatoire, aucun réseau ni paiement activé en production.

## Décision synthétique

Ne pas dépendre d'une seule régie. Construire trois canaux complémentaires :
1. Google AdSense comme socle programmatique, sous réserve de l'approbation du site et de la configuration de la CMP.
2. Une régie panafricaine à tester sur un emplacement limité, après vérification contractuelle et technique.
3. Des partenariats directs avec annonceurs ivoiriens et francophones : sponsoring de rubrique, newsletter, dossier spécial et formats vidéo clairement signalés.

Ne pas garantir de revenus : ils dépendent du trafic réel, de sa géographie, de la qualité éditoriale, du taux de remplissage et des tarifs négociés.

## Réseaux et pistes à examiner

### Google AdSense
- Adapté comme première régie généraliste ; aucune garantie d'acceptation.
- Google exige un contenu original, utile, de qualité, une navigation claire et le respect de ses règles.
- L'éditeur doit pouvoir prouver qu'il contrôle le site et placer le code requis.
- Pour les annonces personnalisées dans l'EEE, au Royaume-Uni et en Suisse, Google exige une CMP certifiée intégrée au TCF de l'IAB.
- Sources officielles :
  - https://support.google.com/adsense/answer/9724
  - https://support.google.com/adsense/answer/7299563
  - https://support.google.com/adsense/answer/13554116?hl=fr
  - https://support.google.com/adsense/answer/9804260

### Addexion
- Régie présentée comme panafricaine, avec couverture annoncée de la Côte d'Ivoire et de plusieurs marchés francophones.
- La page éditeurs annonce une validation du site, des rémunérations CPM/CPC et un seuil de retrait annoncé à 5 000 XOF.
- La page publique annonce une part de revenus de 80 % pour une offre de lancement dont la date de fin annoncée est le 30 novembre 2026 : cette offre est échue au 5 décembre 2026 et ne doit pas être considérée comme acquise.
- À vérifier avant toute intégration : contrat actuel, commission effective, seuils et délais de paiement, pays réellement servis, qualité des annonceurs, politique de données, tag et impact Core Web Vitals.
- Sources :
  - https://addexion.com/publishers
  - https://addexion.com/

**Point contractuel important sur Addexion :** sa page promotionnelle affiche une offre 80/20 limitée aux inscriptions jusqu'au 30 novembre 2026, tandis que ses CGU publiques décrivent une commission susceptible d'évoluer et ses FAQ évoquent un taux standard de 60 à 70 % pour l'éditeur. Ne pas budgéter 80 % sans confirmation écrite dans le contrat ou le tableau de bord du compte. Les CGV publiques indiquent le droit béninois et un délai de retrait pouvant dépendre de la validation des gains. Sources : https://addexion.com/conditions-generales ; https://addexion.com/conditions-generales-de-vente ; https://addexion.com/faq

### SenAds
- Régie se présentant comme orientée vers les audiences africaines et les paiements en FCFA.
- La page annonce une rémunération éditeur de 70 % et l'absence de minimum de trafic à l'inscription.
- À vérifier avant toute intégration : entité contractante, pays servis, méthode de calcul, minimum et fréquence de paiement, annonceurs, consentement et documentation technique.
- Source : https://senads.senmarketing.net/?lang=fr

### Journey by Mediavine — étape ultérieure
- La page officielle indique un minimum de 5 000 sessions mensuelles provenant de pays éligibles, dont la France, et un domaine âgé d'au moins quatre mois.
- À envisager seulement lorsque les statistiques Analytics/Search Console démontrent l'éligibilité.
- Source : https://www.mediavine.com/application-requirements/

## Vente directe aux annonceurs

Créer un dossier commercial avec :
- audience mensuelle vérifiée (utilisateurs, sessions, pages vues et pays) ;
- répartition des rubriques et géographie ;
- formats et emplacements disponibles ;
- grille tarifaire testée, sans inventer d'audience ;
- exemples de campagnes et bilan de diffusion ;
- règles de transparence : tout contenu sponsorisé est identifié, l'annonceur ne contrôle pas les conclusions rédactionnelles.

Prospection prioritaire à construire : banques et fintechs, télécommunications, écoles et universités, événements culturels, tourisme, entreprises ivoiriennes, services aux diasporas, équipementiers et acteurs sportifs. Aucun partenariat ne doit être présenté comme acquis avant signature.

## Architecture commerciale recommandée

1. Emplacements publicitaires sobres : haut de page, après un bloc de lecture, bas d'article.
2. Sponsoring direct de rubriques et newsletters.
3. Dons ponctuels et soutien récurrent facultatif.
4. Offre premium uniquement après mesure de la demande.
5. Vidéo sponsorisée avec identification explicite et séparation stricte de la rédaction.

## Conditions bloquantes avant activation

- Approbation du domaine par la régie choisie.
- CMP certifiée Google/TCF correctement configurée pour les utilisateurs concernés dans l'EEE.
- Politique de confidentialité, cookies, mentions légales et consentement vérifiés.
- Publisher ID, unités publicitaires et ligne ads.txt exacts fournis par le compte ; ne jamais fabriquer ces identifiants.
- Test de performance mobile et contrôle de la densité publicitaire.
- Aucune publicité sur des pages sensibles ou de faible valeur éditoriale.

## Paiements : garde-fous impératifs

L'audit du code a révélé un risque : une URL contenant `?payment_success=true` pouvait déclencher l'activation premium côté navigateur, sans preuve du prestataire. Ce mécanisme a été neutralisé sur la branche de test le 5 décembre 2026.

Avant l'ouverture réelle des paiements :
- créer une fonction serveur/webhook par prestataire retenu ;
- vérifier la signature et l'état auprès du prestataire ;
- enregistrer les références et identifiants idempotents ;
- activer l'abonnement uniquement après confirmation serveur ;
- distinguer pending, succeeded, failed et refunded ;
- interdire à un client navigateur de s'auto-attribuer un paiement réussi ;
- tester les remboursements, doublons, échecs et notifications.

Les liens Wave, Orange Money, PayPal ou autres ne suffisent pas à confirmer un paiement automatiquement. Un transfert manuel reste en attente jusqu'à contrôle humain ou confirmation bancaire fiable.

## Indicateurs à mesurer avant de fixer les tarifs

Sessions et pages vues mensuelles, utilisateurs récurrents à 7/30 jours, part du trafic France/Côte d'Ivoire/autres pays, CTR par canal, inscriptions newsletter, temps de lecture, Core Web Vitals, revenus nets par 1 000 sessions, dons confirmés, taux de conversion et retours annonceurs.

## Prochaines étapes techniques

1. Finaliser les correctifs de sécurité et tester les parcours de paiement.
2. Vérifier les politiques RLS et le schéma réel de Supabase avant toute migration.
3. Corriger le sitemap : robots.txt le déclare, mais le fichier public sitemap.xml n'a pas été trouvé dans le dépôt lors de l'audit.
4. Mettre en place CMP et balises en mode test, sans diffusion réelle.
5. Soumettre ou vérifier le domaine dans AdSense.
6. Demander les conditions commerciales actuelles d'Addexion et SenAds.
7. Lancer une prospection directe avec un media kit fondé sur les statistiques réelles.

