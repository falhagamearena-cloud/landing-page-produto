import { openContactForm } from "./ContactForm";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleDollarSign,
  Link2,
  Repeat2,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { Reveal } from "./motion";
import { useT } from "@/lib/i18n";
import coverageMap from "@/assets/pollux-coverage-map-v4.png.asset.json";
import photoJoinville from "@/assets/pollux-joinville-facility.png.asset.json";
import photoQueretaro from "@/assets/pollux-queretaro.png.asset.json";
import vidAmr from "@/assets/raas-cases-v5.mp4.asset.json";
import vidAmrWebm from "@/assets/raas-cases-v5.webm.asset.json";
import vidAmrPoster from "@/assets/raas-cases-v5-poster.jpg.asset.json";
import facility from "@/assets/pollux-facility-sunset.png.asset.json";
import logoMondelez from "@/assets/logo-mondelez.png.asset.json";
import logoEurofarma from "@/assets/logo-eurofarma.png.asset.json";
import logoBauduco from "@/assets/logo-Bauduco.png.asset.json";
import logoLoreal from "@/assets/logo-loreal.png.asset.json";
import logoMars from "@/assets/logo-mars.png.asset.json";
import logoNestle from "@/assets/logo-nestle.png.asset.json";
import logoSyngenta from "@/assets/logo-syngenta.png.asset.json";
import logoBasf from "@/assets/logo-basf.png.asset.json";
import logoDocol from "@/assets/logo-docol.png.asset.json";
import logoFlorisa from "@/assets/logo-florisa.png.asset.json";
import logoFurukawa from "@/assets/furukawa-2.png.asset.json";
import logoLatam from "@/assets/logo-latam.png.asset.json";
import logoMwm from "@/assets/logo-mwm.png.asset.json";
import logoSabo from "@/assets/logo-sabo.png.asset.json";
import logoUnilever from "@/assets/logo-unilever.png.asset.json";
import challengePhoto from "@/assets/challenge-light.webp.asset.json";
import officialRaasLogo from "@/assets/raas-logo-section-v5.png.asset.json";
import logo30Anos from "@/assets/pollux-30anos.png.asset.json";

function SectionHead({
  eyebrow,
  title,
  sub,
  className = "max-w-3xl",
  titleClass = "mt-5 text-3xl leading-[1.05] font-extrabold sm:text-4xl lg:text-[3.2rem]",
  subClass = "mt-5 text-base leading-relaxed text-muted-foreground",
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
  titleClass?: string;
  subClass?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow flex items-center gap-3">
        <span className="inline-block h-px w-10 bg-primary" />
        {eyebrow}
      </p>
      <h2 className={titleClass}>{title}</h2>
      {sub && <p className={subClass}>{sub}</p>}
    </div>
  );
}

/* ---------------- Problem ---------------- */

export function Problem() {
  const t = useT();
  return (
    <section id="desafio" className="relative isolate overflow-hidden py-16 md:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img
          src={challengePhoto.url}
          alt=""
          width={1641}
          height={722}
          loading="lazy"
          className="h-full w-full object-cover object-right"
        />
        <div className="challenge-photo-veil absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHead
          eyebrow={t.problem.eyebrow}
          className="max-w-none"
          titleClass="mt-5 -mr-4 tracking-[-0.012em] text-[clamp(1.24rem,6.18vw,1.48rem)] leading-[1.18] font-extrabold sm:mr-0 sm:tracking-normal sm:text-[clamp(1.48rem,4.14vw,3.58rem)]"
          title={
            <>
              <span className="block">
                <span className="text-primary">{t.problem.titleA}</span> {t.problem.titleB}
              </span>
              <span className="block">{t.problem.titleC}</span>
              <span className="block">{t.problem.titleD}</span>
              <span className="block">{t.problem.titleE}</span>
            </>
          }
          sub={t.problem.sub}
          subClass="mt-5 max-w-[30ch] text-[19.4px] leading-relaxed text-foreground/95 lg:max-w-[46ch]"
        />

        <div className="mt-10 grid max-w-2xl grid-cols-1 divide-y divide-border/60">
          {t.problem.pains.map((p, i) => (
            <Reveal key={p} delay={i * 50}>
              <div className="flex h-full items-center gap-4 px-6 py-4">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
                />
                <span className="text-[18.2px] font-bold text-foreground/90">{p}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- The shift ---------------- */

const COMPARISON_ICONS = [CircleDollarSign, Repeat2, Wrench, Link2, ShieldCheck];

export function Shift() {
  const t = useT();
  const comparison = t.shift.comparison.map((c, i) => ({
    ...c,
    icon: COMPARISON_ICONS[i] ?? CircleDollarSign,
  }));
  return (
    <section id="raas" className="relative overflow-hidden border-y border-border bg-surface/30">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[160px]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="text-center font-display text-2xl leading-tight font-extrabold text-muted-foreground sm:text-4xl">
            {t.shift.question}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 text-center">
            <h2>
              <img
                src={officialRaasLogo.url}
                alt="Pollux RaaS — Automação por mensalidade"
                width={1798}
                height={132}
                loading="lazy"
                className="mx-auto h-auto w-full max-w-[560px] md:max-w-[780px]"
              />
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t.shift.sub}
            </p>
            <img
              src={logo30Anos.url}
              alt="Pollux Automation — 30 anos"
              width={1098}
              height={236}
              loading="lazy"
              className="mx-auto mt-10 h-auto w-full max-w-[240px] md:max-w-[330px]"
            />
          </div>
        </Reveal>


        <Reveal delay={120}>
          <div className="glow-orange mx-auto mt-20 max-w-3xl border border-primary/40 bg-background p-6 md:p-10">
            <ul className="space-y-px bg-primary/20">
              {comparison.map((c) => (
                <li key={c.newT} className="flex items-start gap-4 bg-background p-5">
                  <c.icon className="mt-1 h-6 w-6 shrink-0 text-primary" strokeWidth={1.5} />
                  <div>
                    <p className="font-display text-[15px] font-bold text-foreground">{c.newT}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{c.newD}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-16 text-center font-display text-xl leading-snug font-extrabold sm:text-3xl">
            {t.shift.closingA}{" "}
            <span className="block text-primary">{t.shift.closingB}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Outcome ---------------- */

export function Outcome() {
  const t = useT();

  return (
    <section id="aplicacoes" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl lg:text-[3.2rem]">
            {t.outcome.titleA}
            <span className="text-primary">{t.outcome.titleH}</span>
            {t.outcome.titleB}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t.outcome.sub}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-14 overflow-hidden border border-border bg-surface/40">
            <video
              muted
              loop
              playsInline
              controls
              preload="none"
              poster={vidAmrPoster.url}
              aria-label={t.outcome.title}
              className="aspect-video w-full bg-background object-cover"
            >
              <source src={vidAmrWebm.url} type="video/webm" />
              <source src={vidAmr.url} type="video/mp4" />
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Clientes ---------------- */

const CLIENTS = [
  { n: "Nestlé", url: "https://www.nestle.com.br", logo: logoNestle.url },
  { n: "Mars", url: "https://www.mars.com", logo: logoMars.url },
  { n: "Bauducco", url: "https://www.bauducco.com.br", logo: logoBauduco.url },
  { n: "Syngenta", url: "https://www.syngenta.com.br", logo: logoSyngenta.url },
  { n: "L'Oréal", url: "https://www.loreal.com/pt-br", logo: logoLoreal.url },
  { n: "BASF", url: "https://www.basf.com/br/pt", logo: logoBasf.url },
  { n: "Unilever", url: "https://www.unilever.com.br", logo: logoUnilever.url },
  { n: "LATAM", url: "https://www.latamairlines.com", logo: logoLatam.url },
  { n: "Florisa", url: "https://www.florisa.com.br", logo: logoFlorisa.url },
  { n: "MWM", url: "https://www.mwm.com.br", logo: logoMwm.url },
  { n: "Sabó", url: "https://www.sabo.com.br", logo: logoSabo.url },
  { n: "Docol", url: "https://www.docol.com.br", logo: logoDocol.url },
  { n: "Furukawa", url: "https://www.furukawalatam.com", logo: logoFurukawa.url, enlarged: true },
  { n: "Mondelez", url: "https://www.mondelezinternational.com.br", logo: logoMondelez.url },
  { n: "Eurofarma", url: "https://www.eurofarma.com.br", logo: logoEurofarma.url },
];

export function Clients() {
  const t = useT();
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHead
          eyebrow={t.clients.eyebrow}
          title={
            <>
              {t.clients.titleA}
              <span className="text-primary">{t.clients.titleH}</span>
              {t.clients.titleB}
            </>
          }
          sub={t.clients.sub}
        />
        <div className="mt-14 grid grid-cols-3 gap-px bg-border/60 lg:grid-cols-5">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.n} delay={i * 60}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center justify-center bg-background p-8 transition-opacity"
                aria-label={`${t.clients.officialSite} ${c.n}`}
              >
                <img
                  src={c.logo}
                  alt={`Logo ${c.n}`}
                  loading="lazy"
                  className={`h-10 w-auto max-w-[140px] object-contain opacity-60 transition-opacity duration-300 hover:opacity-100 ${
                    c.enlarged ? "scale-[1.03]" : ""
                  }`}
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Coverage map ---------------- */

const HUBS = [
  {
    id: "queretaro",
    label: "Querétaro · MX",
    photo: photoQueretaro.url,
    x: 23.74,
    y: 35.04,
  },
  {
    id: "joinville",
    label: "Joinville · SC",
    photo: photoJoinville.url,
    x: 73.98,
    y: 69.22,
  },
];

export function Applications() {
  const t = useT();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="cobertura" className="border-y border-border bg-surface/30 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl lg:text-[3.2rem]">
            {t.coverage.title1a}
            <span className="text-primary">{t.coverage.titleH}</span>
            {t.coverage.title1b}
            <br />
            {t.coverage.title2}
          </h2>

          <div className="mt-12 space-y-4">
            {t.coverage.items.map((c, i) => (
              <Reveal key={c.t} delay={i * 80}>
                <div className="panel rounded-2xl p-6 md:p-8">
                  <h3 className="text-lg font-extrabold md:text-xl">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-4 text-[12px] leading-relaxed tracking-wide text-muted-foreground/80">
            *{t.coverage.footnote}
          </p>
        </div>

        <Reveal delay={120}>
          <div className="relative overflow-hidden">
            <img
              src={coverageMap.url}
              alt={t.coverage.mapAlt}
              loading="lazy"
              width={1240}
              height={1240}
              className="w-full"
            />

            {HUBS.map((h) => (
              <div
                key={h.id}
                className="absolute"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onMouseEnter={() => setActive(h.id)}
                onMouseLeave={() => setActive((a) => (a === h.id ? null : a))}
              >
                <button
                  type="button"
                  onClick={() => setActive((a) => (a === h.id ? null : h.id))}
                  onFocus={() => setActive(h.id)}
                  onBlur={() => setActive(null)}
                  aria-label={`${t.coverage.seeUnit} ${h.label}`}
                  className="relative -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="block h-5 w-5 rounded-full bg-primary shadow-[0_0_0_7px_rgba(255,120,40,0.18)]" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
                </button>

                <div
                  className={`pointer-events-none absolute bottom-6 left-1/2 w-56 -translate-x-1/2 border border-primary/50 bg-background/95 p-2 transition-all duration-300 md:w-72 ${
                    active === h.id ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <img
                    src={h.photo}
                    alt={`Unidade Pollux em ${h.label}`}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  <p className="mt-2 text-center font-display text-[11px] font-extrabold tracking-[0.18em] uppercase">
                    {h.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {t.coverage.mapLegend.map((l) => (
              <span
                key={l.t}
                className="flex items-center gap-2.5 text-[13px] font-bold text-foreground/90"
              >
                <span
                  className={`h-3 w-3 shrink-0 rounded-full ${
                    l.dot === "service"
                      ? "bg-service shadow-[0_0_0_5px_color-mix(in_oklab,var(--color-service)_18%,transparent)]"
                      : "bg-primary shadow-[0_0_0_5px_rgba(255,120,40,0.16)]"
                  }`}
                />
                {l.t}
              </span>
            ))}
          </div>


          <p className="mt-4 text-center text-[11px] tracking-[0.18em] text-muted-foreground">
            {t.coverage.mapInstruction}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Authority ---------------- */

export function Authority() {
  const t = useT();
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <img
        src={facility.url}
        alt={t.authority.imgAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-primary)_0%,var(--color-primary)_38%,color-mix(in_oklab,var(--color-primary)_82%,transparent)_58%,color-mix(in_oklab,var(--color-primary)_25%,transparent)_100%)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <div className="max-w-xl">
          <Reveal>
            <h2 className="text-3xl leading-[1.05] font-extrabold text-primary-foreground sm:text-4xl lg:text-[3.2rem]">
              {t.authority.title}
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-primary-foreground/85">
              {t.authority.sub}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <button
              type="button"
              onClick={openContactForm}
              className="mt-10 inline-flex items-center gap-3 bg-[oklch(0.13_0.004_60)] px-7 py-4 text-[12px] font-bold tracking-[0.14em] text-primary uppercase transition-opacity hover:opacity-90"
            >
              {t.authority.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <div className="text-center">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="inline-block h-px w-10 bg-primary" />
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-5 text-3xl leading-[1.05] font-extrabold sm:text-4xl lg:text-[3.2rem]">
            {t.faq.title}
          </h2>
        </div>

        <div className="mt-14 border-y border-border">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-border last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-extrabold sm:text-xl">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
