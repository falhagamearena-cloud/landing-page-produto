CREATE TABLE public.raas_defender_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 24),
  company text NOT NULL DEFAULT '' CHECK (char_length(company) <= 30),
  phase smallint NOT NULL CHECK (phase BETWEEN 0 AND 2),
  score integer NOT NULL CHECK (score > -100000 AND score < 300000),
  share smallint NOT NULL DEFAULT 0 CHECK (share BETWEEN 0 AND 100),
  delivered integer NOT NULL DEFAULT 0 CHECK (delivered BETWEEN 0 AND 2000),
  win boolean NOT NULL DEFAULT false,
  played_at bigint NOT NULL,
  game_version smallint NOT NULL DEFAULT 5,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.raas_defender_scores TO service_role;

ALTER TABLE public.raas_defender_scores ENABLE ROW LEVEL SECURITY;

CREATE INDEX raas_defender_scores_phase_score_idx
  ON public.raas_defender_scores (phase, score DESC, created_at ASC);

CREATE INDEX raas_defender_scores_created_at_idx
  ON public.raas_defender_scores (created_at DESC);