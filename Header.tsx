import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/raas-logo-header-final.png.asset.json";
import { LANGS, useLang } from "@/lib/i18n";
import { openContactForm } from "@/components/site/ContactForm";

function LangSwitcher({ onPick }: { onPick?: () => void }) {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 border border-border px-1 py-1">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => {
            setLang(l.code);
            onPick?.();
          }}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          className={`px-2 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  const NAV = [
    { label: t.nav.challenge, href: "#desafio" },
    { label: t.nav.raas, href: "#raas" },
    { label: t.nav.applications, href: "#aplicacoes" },
    { label: t.nav.support, href: "#cobertura" },
    { label: t.nav.simulation, href: "#simulador" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-20 md:px-10 xl:gap-6">
        <a href="#topo" className="flex shrink-0 items-center">
          <img
            src={logo.url}
            alt="Pollux RaaS — Automação por mensalidade"
            className="h-[24.86px] w-auto max-w-[calc(100vw-6.5rem)] shrink-0 object-contain object-left sm:h-[28.38px] md:h-[32.01px] lg:h-[35.53px] lg:max-w-[396px] 2xl:max-w-none"
            width={1786}
            height={120}
          />
        </a>

        <nav className="hidden shrink-0 items-center gap-3 2xl:gap-8 xl:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openContactForm}
            className="hidden shrink-0 bg-primary px-4 py-3 text-[11px] font-bold tracking-[0.08em] whitespace-nowrap text-primary-foreground uppercase transition-all hover:bg-primary-soft md:inline-flex"
          >
            {t.nav.contact}
          </button>
          <div className="hidden md:block">
            <LangSwitcher />
          </div>
          <button
            type="button"
            aria-label={t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/98 backdrop-blur-xl xl:hidden">
          <nav className="mx-auto flex max-w-[1400px] flex-col px-5 py-4">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-4 text-sm font-semibold tracking-wide uppercase"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openContactForm();
              }}
              className="mt-5 bg-primary px-5 py-4 text-center text-[12px] font-bold tracking-[0.14em] text-primary-foreground uppercase"
            >
              {t.nav.contact}
            </button>
            <div className="mt-4 flex justify-center md:hidden">
              <LangSwitcher onPick={() => setOpen(false)} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
