CREATE TABLE public.page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  visitor_id text NOT NULL,
  session_id text NOT NULL,
  event text NOT NULL DEFAULT 'pageview',
  path text NOT NULL DEFAULT '/',
  referrer text NOT NULL DEFAULT '',
  utm_source text NOT NULL DEFAULT '',
  device text NOT NULL DEFAULT '',
  browser text NOT NULL DEFAULT '',
  language text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT ''
);
GRANT ALL ON public.page_views TO service_role;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
CREATE INDEX page_views_created_idx ON public.page_views (created_at);