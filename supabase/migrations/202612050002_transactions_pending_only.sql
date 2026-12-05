-- Transactions: journaliser les tentatives de paiement sans permettre au navigateur
-- de déclarer lui-même un paiement réussi ou d'activer un abonnement.
-- À tester en préproduction après vérification de l'existence éventuelle d'une table homonyme.

BEGIN;

CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" TEXT,
  email TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  method TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('subscription', 'donation')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  date TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Transactions: insertion de demandes en attente" ON public.transactions;
CREATE POLICY "Transactions: insertion de demandes en attente"
ON public.transactions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND (
    (type = 'donation' AND ("userId" IS NULL OR "userId" = 'anonymous' OR "userId" = auth.uid()::text))
    OR
    (type = 'subscription' AND auth.uid() IS NOT NULL AND "userId" = auth.uid()::text)
  )
);

DROP POLICY IF EXISTS "Transactions: lecture personnelle" ON public.transactions;
CREATE POLICY "Transactions: lecture personnelle"
ON public.transactions
FOR SELECT
TO authenticated
USING (
  "userId" = auth.uid()::text
  OR auth.jwt() ->> 'email' = 'akwabanewsinfo@gmail.com'
);

DROP POLICY IF EXISTS "Transactions: administration" ON public.transactions;
CREATE POLICY "Transactions: administration"
ON public.transactions
FOR ALL
TO authenticated
USING (auth.jwt() ->> 'email' = 'akwabanewsinfo@gmail.com')
WITH CHECK (auth.jwt() ->> 'email' = 'akwabanewsinfo@gmail.com');

COMMIT;
