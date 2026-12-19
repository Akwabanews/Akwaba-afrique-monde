-- Review schema and test in staging before applying to production.
-- Existing articles are not rewritten; metrics-only updates remain possible.
BEGIN;
CREATE OR REPLACE FUNCTION public.enforce_article_publication_gate()
RETURNS trigger LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM 'published' THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' THEN
    IF (to_jsonb(NEW) - ARRAY['views','likes','reactions','commentscount','commentsCount']) =
       (to_jsonb(OLD) - ARRAY['views','likes','reactions','commentscount','commentsCount']) THEN
      RETURN NEW;
    END IF;
  END IF;
  IF coalesce(btrim(NEW.title),'') = '' OR coalesce(btrim(NEW.content),'') = ''
     OR coalesce(btrim(NEW.author),'') = '' OR NEW.date IS NULL THEN
    RAISE EXCEPTION 'Publication blocked: missing title, content, author or date';
  END IF;
  IF coalesce(NEW.source,'') !~ 'https://[^[:space:]<>"]+' THEN
    RAISE EXCEPTION 'Publication blocked: missing HTTPS source';
  END IF;
  IF coalesce(btrim(NEW.image),'') <> '' AND
     coalesce(btrim(coalesce(to_jsonb(NEW)->>'imagecredit',to_jsonb(NEW)->>'imageCredit')),'') = '' THEN
    RAISE EXCEPTION 'Publication blocked: missing image credit';
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS article_publication_gate ON public.articles;
CREATE TRIGGER article_publication_gate BEFORE INSERT OR UPDATE ON public.articles
FOR EACH ROW EXECUTE FUNCTION public.enforce_article_publication_gate();
COMMIT;
-- Rollback: DROP TRIGGER article_publication_gate ON public.articles;
-- DROP FUNCTION public.enforce_article_publication_gate();
-- Structural checks only: no claim of factual verification or image licensing.
