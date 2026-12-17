import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const PASSWORD = "mktpollux2026";

// Rotulo de exibicao para visitas em que o navegador nao informou a origem.
const DIRECT_LABEL = "Link direto / aba anônima";

// Base congelada copiada da aba Analises em 03/11/2026 10:09 (Brasilia).
// NAO e relida da aba Analises: os unicos numeros que crescem sao os acessos
// registrados por esta pagina a partir de BASELINE_AT.
const BASELINE_AT = "2026-11-03T13:09:00Z";
const BASELINE = {
  views: 51,
  visits: 51,
  bounceRate: 41,
  avgDuration: 21,
  referrers: { [DIRECT_LABEL]: 39, "linkedin.com": 7, "preview.hubspoteditor.com": 3, "teams.public.onecdn.static.microsoft": 1, "com.google.android.googlequicksearchbox": 1 } as Record<string, number>,
  devices: { desktop: 44, mobile: 7 } as Record<string, number>,
  countries: {} as Record<string, number>,
};

const SOCIAL = /linkedin|facebook|instagram|twitter|t\.co$|x\.com|whatsapp|youtube|tiktok|pinterest|lnkd\.in/i;
const SEARCH = /google\.|bing\.|yahoo\.|duckduckgo|ecosia|baidu|yandex|chatgpt|openai|perplexity|googlequicksearchbox/i;
type Channel = "seo" | "social" | "referral" | "direct" | "ads";
function channel(r: { referrer: string; utm_source: string }): Channel {
  if (r.utm_source) return "ads";
  const ref = (r.referrer || "").toLowerCase();
  if (!ref) return "direct";
  if (SOCIAL.test(ref)) return "social";
  if (SEARCH.test(ref)) return "seo";
  return "referral";
}

function merge(own: [string, number][], base: Record<string, number>) {
  const m = new Map(Object.entries(base));
  for (const [k, v] of own) m.set(k, (m.get(k) ?? 0) + v);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
}

type Row = {
  created_at: string;
  visitor_id: string;
  session_id: string;
  event: string;
  referrer: string;
  utm_source: string;
  device: string;
  browser: string;
  language: string;
  country: string;
};

function count(rows: Row[], key: keyof Row, fallback = DIRECT_LABEL) {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = r[key] || fallback;
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
}

export const getReport = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string().max(100), range: z.enum(["all", "24h", "48h", "7d"]).default("all") }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== PASSWORD) return { ok: false as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Dados atualizados uma vez por dia, as 10h de Brasilia (13:00 UTC).
    const now = new Date();
    const cutoff = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 13));
    if (cutoff > now) cutoff.setUTCDate(cutoff.getUTCDate() - 1);
    const hours = { "24h": 24, "48h": 48, "7d": 168 } as const;
    const useBase = data.range === "all";
    const since = useBase ? BASELINE_AT : new Date(cutoff.getTime() - hours[data.range as keyof typeof hours] * 3600e3).toISOString();
    const B = useBase ? BASELINE : { views: 0, visits: 0, bounceRate: 0, avgDuration: 0, referrers: {}, devices: {}, countries: {} };
    const rows: Row[] = [];
    for (let from = 0; from < 50000; from += 1000) {
      const { data: page, error } = await supabaseAdmin
        .from("page_views")
        .select("created_at,visitor_id,session_id,event,referrer,utm_source,device,browser,language,country")
        .gte("created_at", since)
        .lt("created_at", cutoff.toISOString())
        .order("created_at")
        .range(from, from + 999);
      if (error) throw new Error(error.message);
      rows.push(...(page ?? []));
      if (!page || page.length < 1000) break;
    }
    const views = rows.filter((r) => r.event === "pageview");
    const byDay = new Map<string, { views: number; visitors: Set<string>; ch: Record<Channel, number> }>();
    for (const r of views) {
      const d = r.created_at.slice(0, 10);
      const e = byDay.get(d) ?? { views: 0, visitors: new Set(), ch: { seo: 0, social: 0, referral: 0, direct: 0, ads: 0 } };
      e.views++;
      e.ch[channel(r)]++;
      e.visitors.add(r.visitor_id);
      byDay.set(d, e);
    }
    const sessViews = new Map<string, number>();
    for (const r of views) sessViews.set(r.session_id, (sessViews.get(r.session_id) ?? 0) + 1);
    const sessions = sessViews.size;
    const bounces = [...sessViews.values()].filter((v) => v === 1).length;
    return {
      ok: true as const,
      updatedAt: cutoff.toISOString(),
      since,
      totals: {
        views: B.views + views.length,
        visitors: new Set(views.map((r) => r.visitor_id)).size,
        sessions: B.visits + sessions,
        bounceRate: B.visits + sessions ? Math.round((B.bounceRate * B.visits + bounces * 100) / (B.visits + sessions)) : 0,
        avgDuration: B.avgDuration,
        formOpens: rows.filter((r) => r.event === "form_open").length,
        formSubmits: rows.filter((r) => r.event === "form_submit").length,
      },
      daily: [...byDay.entries()].map(([day, v]) => ({ day, views: v.views, visitors: v.visitors.size, ...v.ch })),
      referrers: merge(count(views, "referrer"), B.referrers),
      utm: count(views, "utm_source", "Sem campanha"),
      devices: merge(count(views, "device", "Não identificado"), B.devices),
      browsers: count(views, "browser", "Não identificado"),
      countries: merge(count(views, "country", "Não informado"), B.countries),
      languages: count(views, "language", "Não informado"),
    };
  });
