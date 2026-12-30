# Conservation des liens d’Akwaba Info

Les 237 adresses du sitemap du 30 décembre 2026 ont affiché un article après contrôle, dont six après indisponibilité temporaire. Trois adresses personnalisées ont différé des adresses publiées et sept autres ont un tiret final. Les dix variantes proposées ne figurent pas dans le sitemap. Seule la variante personnalisée de Locarno a été observée sur une page introuvable. Vérifier les autres variantes avant activation.

## Préparation

Utiliser Python 3.9 ou ultérieur. Enregistrer le sitemap XML actuel de https://akwaba-infos.fr/sitemap.xml dans un fichier local. Exécuter depuis ce dossier.

    python3 test_liens.py
    python3 generer.py sitemap.xml > bloc-apache.txt

Pour conserver les anciens liens après changement de titre, garder hors du dépôt des exports CSV des articles publics contenant uniquement les colonnes id,slug. Utiliser les identifiants permanents du même site. Passer les exports dans l’ordre chronologique. Le dernier fait référence. Réexécuter après chaque publication ou changement d’adresse.

    python3 generer.py sitemap.xml ancien.csv intermediaire.csv actuel.csv > bloc-apache.txt

Le générateur omet les sources toujours publiées et les destinations absentes du sitemap. Il refuse les associations ambiguës. Les adresses anciennes inconnues nécessitent un historique fiable. Le script ne découvre pas les articles absents de tous les exports.

## Hostinger

Sauvegarder le .htaccess actif hors de la racine publique. Vérifier les correspondances et les éventuelles routes hors sitemap. Insérer uniquement le bloc généré avant la règle générale article dans le .htaccess racine, en remplaçant le précédent bloc délimité. Tester en préproduction les variantes, les URL finales, une URL inconnue et les brouillons. Attendre une seule redirection pour une variante, une page publique accessible pour chaque cible et aucune exposition des brouillons. Si besoin retirer le bloc et restaurer la sauvegarde. Ne jamais remplacer le fichier complet par cet extrait.

Pour les nouveaux articles, conserver le slug d’origine lors des modifications, partager le lien fourni par le site et le vérifier en accès direct après publication. Un incident de base de données doit être diagnostiqué séparément. Ces règles ne rétablissent pas une connexion défaillante et ne garantissent pas l’indexation.
