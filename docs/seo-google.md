# Référencement Google

Cette branche ne déploie rien. Les URLs canoniques /article/<slug> suivent les URLs observées sur le site en ligne ; les anciens liens ?article= restent lisibles. Vérifier la réécriture Apache/LiteSpeed (ou l'équivalent de l'hébergeur) en préproduction.

Pour le build de production, fournir SEO_SUPABASE_URL et SEO_SUPABASE_ANON_KEY (clé publique anon, jamais service_role), et SEO_REQUIRE_CLOUD=1. Les sitemaps utilisent uniquement les métadonnées des publications accessibles par la politique RLS publique. Sans configuration, le build de test génère uniquement les entrées éditoriales locales. Relancer la génération et déployer les deux XML à chaque publication pour maintenir le sitemap d’actualité à jour.

Vérifier sur le domaine réel : HTTP 200 et XML pour /sitemap.xml et /news-sitemap.xml, HTTP 200 et article correct pour chaque URL publiée, canonical, NewsArticle et images dans le test Google des résultats enrichis. Soumettre les deux sitemaps dans Search Console après validation de la propriété. Google décide de l’indexation et de l’affichage dans Actualités.
