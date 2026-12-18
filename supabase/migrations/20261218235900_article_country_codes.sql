-- Apply only after backing up and verifying the production schema.
BEGIN;
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS "countryCodes" text[] NOT NULL DEFAULT ARRAY[]::text[];
CREATE INDEX IF NOT EXISTS articles_country_codes_gin ON public.articles USING gin ("countryCodes");
COMMIT;
