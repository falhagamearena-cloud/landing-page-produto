import { useEffect, useRef } from "react";
import { Linkedin } from "lucide-react";
import { openContactForm } from "@/components/site/ContactForm";
import logo from "@/assets/raas-logo-footer-v6.png.asset.json";
import polluxLogo from "@/assets/pollux-logo-footer-v2.png.asset.json";
import { useT } from "@/lib/i18n";

/* ---------------- Simulator ---------------- */

export function Simulator() {
  const t = useT();
  const drawingRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = drawingRef.current;
    if (!iframe) return;
    let observer: ResizeObserver | undefined;
    const attach = () => {
      observer?.disconnect();
      const drawing = iframe.contentDocument?.querySelector(".prx");
      if (!drawing) return;
      const resize = () => {
        iframe.style.height = `${Math.ceil(drawing.getBoundingClientRect().height) + 2}px`;
      };
      observer = new ResizeObserver(resize);
      observer.observe(drawing);
      resize();
    };
    iframe.addEventListener("load", attach);
    if (iframe.contentDocument?.readyState === "complete") attach();
    return () => {
      iframe.removeEventListener("load", attach);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      id="simulador"
      className="scroll-mt-20 border-y border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-5xl">
          <h2 className="text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[2.6rem]">
            {t.simulator.title1}{" "}
            <span className="text-primary">{t.simulator.titleHl}</span>
            <br />
            {t.simulator.title2}
          </h2>
        </div>
        <iframe
          ref={drawingRef}
          title={`${t.simulator.title1} ${t.simulator.titleHl} ${t.simulator.title2}`}
          src="/fabrica-layout-site.html"
          className="mx-auto mt-10 block aspect-[4/3] h-auto min-h-[320px] w-full border-0 bg-transparent sm:aspect-auto sm:h-[750px] sm:min-h-0"
          loading="lazy"
          scrolling="no"
        />
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {t.simulator.legend.map((l) => (
            <span
              key={l.t}
              className="flex items-center gap-2.5 text-[13px] font-bold text-foreground/90"
            >
              <span
                className={`h-3 w-3 shrink-0 rounded-full ${
                  l.dot === "auxiliary"
                    ? "bg-auxiliary shadow-[0_0_0_5px_color-mix(in_oklab,var(--color-auxiliary)_18%,transparent)]"
                    : l.dot === "return"
                      ? "bg-return-flow shadow-[0_0_0_5px_color-mix(in_oklab,var(--color-return-flow)_18%,transparent)]"
                      : "bg-primary shadow-[0_0_0_5px_rgba(255,120,40,0.16)]"
                }`}
              />
              {l.t}
            </span>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl rounded-xl border border-border bg-card px-5 py-4 text-center text-[13px] leading-relaxed text-foreground/85 md:text-[14px]">
          {t.simulator.note}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Footer + sticky mobile CTA ---------------- */

export function Footer() {
  const t = useT();
  return (
    <footer className="bg-background py-14 pb-28 text-foreground md:pb-14">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-[1.2fr_0.8fr] md:px-10">
        <div>
          <div className="flex items-center">
            <img
              src={logo.url}
              alt="Pollux RaaS — Automação por mensalidade"
              className="h-[28.8px] w-auto shrink-0 md:h-[38.4px]"
              width={1798}
              height={132}
              loading="lazy"
            />
          </div>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-foreground/90">
            {t.footer.text}
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <img
            src={polluxLogo.url}
            alt="Pollux"
            className="h-12 w-auto self-start md:h-14 md:self-end"
            width={1098}
            height={236}
            loading="lazy"
          />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:atendimento@pollux.com.br"
              className="text-[15px] text-foreground transition-opacity hover:opacity-70"
            >
              atendimento@pollux.com.br
            </a>
            <a
              href="https://www.linkedin.com/company/pollux-automation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] text-foreground transition-opacity hover:opacity-70"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
          <p className="mt-4 text-[12px] text-foreground/70">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileCta() {
  const t = useT();
  return (
    <div role="region" aria-label={t.nav.contact} className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <button
        type="button"
        onClick={openContactForm}
        className="flex w-full items-center justify-center bg-primary px-6 py-4 text-[13px] font-bold tracking-[0.14em] text-primary-foreground uppercase"
      >
        {t.mobileCta}
      </button>
    </div>
  );
}
