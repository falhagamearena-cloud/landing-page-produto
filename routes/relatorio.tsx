import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getReport } from "@/lib/report.functions";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const fmtDay = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("pt-BR", { day: "numeric", month: "short" });

const CHANNELS = [
  ["seo", "SEO & AEO"],
  ["social", "Redes sociais"],
  ["referral", "Referência"],
  ["direct", "Direto"],
  ["ads", "Anúncios"],
] as const;

function DayTooltip({ active, payload }: { active?: boolean; payload?: { payload: Record<string, number | string> }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload ?? {};
  return (
    <div className="min-w-[200px] border border-border bg-background p-4 text-sm shadow-lg">
      <p className="font-bold">{fmtDay(String(d["day"]))}</p>
      <div className="mt-3 flex justify-between gap-6">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary" />Geral</span>
        <span className="font-bold">{d["views"]}</span>
      </div>
      {CHANNELS.map(([k, l]) => (
        <div key={k} className="mt-1.5 flex justify-between gap-6 text-muted-foreground">
          <span className="pl-[18px]">{l}</span>
          <span>{d[k] ?? 0}</span>
        </div>
      ))}
    </div>
  );
}

export const Route = createFileRoute("/relatorio")({
  head: () => ({
    meta: [
      { title: "Relatório de acessos | Pollux RaaS" },
      { name: "description", content: "Relatório interno de visitas e acessos da landing page Pollux RaaS." },
      { property: "og:title", content: "Relatório de acessos | Pollux RaaS" },
      { property: "og:description", content: "Relatório interno de visitas da landing page Pollux RaaS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReportPage,
});

type Report = Extract<Awaited<ReturnType<typeof getReport>>, { ok: true }>;

function ReportPage() {
  const fetchReport = useServerFn(getReport);
  const [password, setPassword] = useState("");
  const [data, setData] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState<"all" | "24h" | "48h" | "7d">("all");

  async function load(sel = range) {
    setLoading(true);
    setError("");
    try {
      const r = await fetchReport({ data: { password, range: sel } });
      if (!r.ok) setError("Senha incorreta.");
      else setData(r);
    } catch {
      setError("Não foi possível carregar o relatório.");
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5 text-foreground">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            load();
          }}
          className="w-full max-w-sm border border-border bg-surface/40 p-8"
        >
          <h1 className="text-xl font-extrabold">Acessar relatório</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            aria-label="Senha"
            className="mt-6 w-full border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-primary"
          />
          {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
          <button disabled={loading} className="mt-5 w-full bg-primary px-4 py-3 text-sm font-bold tracking-wider text-primary-foreground uppercase disabled:opacity-60">
            {loading ? "Carregando..." : "Entrar"}
          </button>
          <Link to="/" className="mt-5 block text-center text-xs text-muted-foreground hover:text-foreground">
            Voltar ao site
          </Link>
        </form>
      </main>
    );
  }

  const t = data.totals;
  const cards = [
    ["Visualizações", t.views],
    ["Visitas", t.sessions],
    ["Tempo médio", `${Math.floor(t.avgDuration / 60)}m ${t.avgDuration % 60}s`],
    ["Taxa de rejeição", `${t.bounceRate}%`],
    ["Formulários abertos", t.formOpens],
    ["Formulários enviados", t.formSubmits],
  ] as const;
  const lists = [
    ["Origem do tráfego", data.referrers],
    ["Campanhas (utm_source)", data.utm],
    ["Dispositivos", data.devices],
    ["Navegadores", data.browsers],
    ["Países", data.countries],
    ["Idiomas", data.languages],
  ] as const;

  const listNotes: Record<string, string> = {
    "Origem do tráfego":
      "“Link direto / aba anônima” = o navegador não informou de onde a visita veio: endereço digitado ou favorito, link aberto dentro de um app (WhatsApp, Teams, e-mail) ou navegador que oculta essa informação.",
  };

  return (
    <main className="report-print min-h-screen bg-background px-5 py-10 text-foreground md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold md:text-3xl">Relatório da landing page</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Período: {range === "all" ? "de 29/10/2026" : { "24h": "últimas 24h", "48h": "últimas 48h", "7d": "últimos 7 dias" }[range]} · atualizado diariamente às 10h (última atualização: {new Date(data.updatedAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })})
            </p>
            <div className="mt-4 flex flex-wrap gap-2 print:hidden">
              {([["all", "Total"], ["24h", "Últimas 24h"], ["48h", "Últimas 48h"], ["7d", "Últimos 7 dias"]] as const).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  disabled={loading}
                  onClick={() => { setRange(k); load(k); }}
                  className={`border px-3 py-1.5 text-xs font-bold ${range === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-primary px-4 py-2 text-sm font-bold text-primary-foreground print:hidden"
            >
              Baixar PDF
            </button>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground print:hidden">Voltar ao site</Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px bg-border md:grid-cols-3 lg:grid-cols-6">
          {cards.map(([label, value]) => (
            <div key={label} className="bg-background p-5">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-2 text-2xl font-extrabold text-primary">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-8 border border-border p-5">
          <h2 className="text-sm font-bold">Visualizações por dia</h2>
          {data.daily.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Ainda sem dados neste período.</p>
          ) : (
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.daily} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="day" tickFormatter={fmtDay} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip trigger="click" content={<DayTooltip />} cursor={{ stroke: "var(--color-border)" }} />
                  <Area type="monotone" dataKey="views" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#viewsFill)" activeDot={{ r: 5 }} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="mt-2 text-xs text-muted-foreground print:hidden">Clique em um dia para ver a origem das visualizações.</p>
            </div>
          )}
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lists.map(([title, items]) => (
            <section key={title} className="border border-border p-5">
              <h2 className="text-sm font-bold">{title}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {items.length === 0 && <li className="text-muted-foreground">Sem dados</li>}
                {items.map(([k, v]) => (
                  <li key={k} className="flex justify-between gap-4">
                    <span className="truncate text-foreground/90">{k}</span>
                    <span className="font-bold">{v}</span>
                  </li>
                ))}
              </ul>
              {listNotes[title] && (
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{listNotes[title]}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
