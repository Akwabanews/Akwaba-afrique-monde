-- Migration de durcissement à RELIRE puis appliquer dans un environnement de préproduction.
-- Ne pas exécuter en production sans sauvegarde et validation du schéma réel.
-- Objectifs : masquer les articles programmés jusqu'à leur date et empêcher l'auto-attribution Premium.

BEGIN;

-- Les politiques permissives PostgreSQL sont combinées avec OR.
-- On remplace donc explicitement la politique de lecture publique initiale.
DROP POLICY IF EXISTS "Articles: lecture publique" ON public.articles;
DROP POLICY IF EXISTS "Lecture publique des articles publiés" ON public.articles;

CREATE POLICY "Articles publics publiés et à échéance"
ON public.articles
FOR SELECT
TO anon, authenticated
USING (
  status = 'published'
  AND (scheduledAt IS NULL OR scheduledAt <= now())
);

-- Les utilisateurs peuvent conserver l'édition de leurs champs de profil ordinaires,
-- mais ne peuvent pas s'attribuer un rôle, un statut Premium ou des avantages.
CREATE OR REPLACE FUNCTION public.prevent_self_premium_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, auth
AS $$
BEGIN
  IF COALESCE(auth.jwt() ->> 'email', '') <> 'akwabanewsinfo@gmail.com' THEN
    IF NEW.role IS DISTINCT FROM OLD.role
       OR NEW."isPremium" IS DISTINCT FROM OLD."isPremium"
       OR NEW."premiumSince" IS DISTINCT FROM OLD."premiumSince"
       OR NEW."premiumUntil" IS DISTINCT FROM OLD."premiumUntil"
       OR NEW."paymentMethod" IS DISTINCT FROM OLD."paymentMethod"
       OR NEW.points IS DISTINCT FROM OLD.points
       OR NEW.history IS DISTINCT FROM OLD.history THEN
      RAISE EXCEPTION 'Modification de champs réservés au serveur ou à l’administration';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_profile_entitlements ON public.profiles;
CREATE TRIGGER protect_profile_entitlements
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.prevent_self_premium_escalation();

COMMIT;
