-- Run this in the Supabase SQL editor for the project whose DATABASE_URL you use.
-- Veto connects with the Postgres role from the connection string, so this table
-- is private to that role. Do not grant anon or authenticated access to it.

CREATE TABLE IF NOT EXISTS public.veto_reviews (
  id TEXT PRIMARY KEY,
  review_id TEXT NOT NULL,
  document_name TEXT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.veto_reviews ENABLE ROW LEVEL SECURITY;


CREATE TABLE IF NOT EXISTS public.veto_sessions (
  id TEXT PRIMARY KEY,
  document JSONB NOT NULL,
  session JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.veto_sessions ENABLE ROW LEVEL SECURITY;

-- Private bucket for exported redlines.
INSERT INTO storage.buckets (id, name, public)
VALUES ('veto-exports', 'veto-exports', false)
ON CONFLICT (id) DO NOTHING;
