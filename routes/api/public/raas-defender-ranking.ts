import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const phaseSchema = z.coerce.number().int().min(0).max(2);
const entrySchema = z.object({
  name: z.string().trim().min(1).max(24),
  company: z.string().trim().max(30).default(""),
  phase: z.number().int().min(0).max(2),
  score: z.number().int().gt(-100000).lt(300000),
  share: z.number().int().min(0).max(100).default(0),
  delivered: z.number().int().min(0).max(2000).default(0),
  win: z.boolean().default(false),
  ts: z.number().int().positive(),
  v: z.number().int().min(1).max(100).default(5),
});

export const Route = createFileRoute("/api/public/raas-defender-ranking")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const rawPhase = url.searchParams.get("phase");
        const parsedPhase = rawPhase === null ? null : phaseSchema.safeParse(rawPhase);
        if (parsedPhase !== null && !parsedPhase.success) {
          return Response.json({ error: "Invalid phase" }, { status: 400 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        let query = supabaseAdmin
          .from("raas_defender_scores")
          .select("id,name,company,phase,score,share,delivered,win,played_at,game_version,created_at")
          .order("score", { ascending: false })
          .limit(rawPhase === null ? 1000 : 100);
        if (parsedPhase?.success) query = query.eq("phase", parsedPhase.data);

        const { data, error } = await query;
        if (error) {
          console.error(`Ranking read failed: ${error.message}`);
          return Response.json({ error: "Ranking unavailable" }, { status: 500 });
        }

        return Response.json({
          rows: (data ?? []).map((row) => ({
            id: row.id,
            name: row.name,
            company: row.company,
            phase: row.phase,
            score: row.score,
            share: row.share,
            delivered: row.delivered,
            win: row.win,
            ts: row.played_at,
            v: row.game_version,
            created: row.created_at,
          })),
        });
      },
      POST: async ({ request }) => {
        const contentLength = Number(request.headers.get("content-length") ?? "0");
        if (contentLength > 4096) {
          return Response.json({ error: "Payload too large" }, { status: 413 });
        }

        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = entrySchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json({ error: "Invalid score" }, { status: 400 });
        }

        const entry = parsed.data;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin
          .from("raas_defender_scores")
          .insert({
            name: entry.name,
            company: entry.company,
            phase: entry.phase,
            score: entry.score,
            share: entry.share,
            delivered: entry.delivered,
            win: entry.win,
            played_at: entry.ts,
            game_version: entry.v,
          })
          .select("id")
          .single();
        if (error) {
          console.error(`Ranking save failed: ${error.message}`);
          return Response.json({ error: "Score not saved" }, { status: 500 });
        }

        const [{ count: above }, { count: total }] = await Promise.all([
          supabaseAdmin
            .from("raas_defender_scores")
            .select("id", { count: "exact", head: true })
            .eq("phase", entry.phase)
            .gt("score", entry.score),
          supabaseAdmin
            .from("raas_defender_scores")
            .select("id", { count: "exact", head: true })
            .eq("phase", entry.phase),
        ]);

        return Response.json({ id: data.id, rank: (above ?? 0) + 1, total: total ?? 1 }, { status: 201 });
      },
    },
  },
});