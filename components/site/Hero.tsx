import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { openContactForm } from "@/components/site/ContactForm";
import heroVideoWebm from "@/assets/raas-hero-light.webm.asset.json";
import heroVideoMp4 from "@/assets/raas-hero-light.mp4.asset.json";
import heroPoster from "@/assets/raas-hero-light-poster.webp.asset.json";
import { useT } from "@/lib/i18n";
import nestle from "@/assets/logo-nestle.png.asset.json";
import mars from "@/assets/logo-mars.png.asset.json";
import unilever from "@/assets/logo-unilever.png.asset.json";
import basf from "@/assets/logo-basf.png.asset.json";
import loreal from "@/assets/logo-loreal.png.asset.json";
import mondelez from "@/assets/logo-mondelez.png.asset.json";

const TRUST_LOGOS = [
  { name: "Nestlé", image: nestle }, { name: "Mars", image: mars },
  { name: "Unilever", image: unilever }, { name: "BASF", image: basf },
  { name: "L'Oréal", image: loreal }, { name: "Mondelez", image: mondelez },
];

function findNextSection() {
  const topOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return Array.from(document.querySelectorAll<HTMLElement>("main > section"))
    .find((section) => section.getBoundingClientRect().top >
      topOffset + (parseFloat(getComputedStyle(section).scrollMarginTop) || 0) + 24);
}

export function Hero() {
  const t = useT();
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [posterReady, setPosterReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [hasNextSection, setHasNextSection] = useState(true);

  const goToNextSection = () => {
    const next = findNextSection();
    next?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  };

  useEffect(() => {
    if (posterRef.current?.complete) setPosterReady(true);
  }, []);

  useEffect(() => {
    if (!posterReady || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setVideoReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, [posterReady]);

  useEffect(() => {
    if (!videoReady) return;
    const el = videoRef.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) void el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [videoReady]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
      setHasNextSection(Boolean(findNextSection()));
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
    <section id="topo" className="relative min-h-[100svh] overflow-hidden">
      <div ref={progressRef} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-primary" />
      <img
        ref={posterRef}
        src={heroPoster.url}
        alt=""
        width={1280}
        height={730}
        fetchPriority="high"
        onLoad={() => setPosterReady(true)}
        className={`absolute inset-0 h-full w-full object-cover ${videoPlaying ? "invisible" : "opacity-70"}`}
      />
      {videoReady && <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        poster={heroPoster.url}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setVideoPlaying(true)}
        onError={() => setVideoPlaying(false)}
      >
        <source src={heroVideoWebm.url} type="video/webm" />
        <source src={heroVideoMp4.url} type="video/mp4" />
      </video>}

      {/* cinematic gradients for a natural transition into the page */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,var(--background)_4%,color-mix(in_oklab,var(--background)_82%,transparent)_34%,color-mix(in_oklab,var(--background)_25%,transparent)_70%,color-mix(in_oklab,var(--background)_60%,transparent)_100%)]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[linear-gradient(to_top,var(--background),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,var(--background),transparent)]" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
      <div
        className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[140px]"
        style={{ animation: "pulse-soft 7s ease-in-out infinite" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--primary)_70%,transparent),transparent)] [animation:scan-line_9s_linear_infinite]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center px-5 pt-28 pb-24 md:px-10">
        <div className="max-w-4xl">
          <h1 className="text-[2.6rem] leading-[0.98] font-extrabold sm:text-6xl lg:text-[5rem]">
            {t.hero.title1a}{" "}
            <span className="text-primary">{t.hero.title1h}</span>{" "}
            {t.hero.title1b}
            <br />
            {t.hero.titleMid}
            <br />
            {t.hero.title2}
          </h1>

          <p className="mt-7 max-w-none text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.sub1}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={openContactForm}
              className="group inline-flex items-center justify-center gap-3 bg-primary px-8 py-5 text-[13px] font-bold tracking-[0.14em] text-primary-foreground uppercase transition-all hover:bg-primary-soft active:scale-[0.98]"
            >
              {t.hero.cta1}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-7 grid max-w-xl grid-cols-3 items-center gap-x-6 gap-y-5 sm:grid-cols-6" aria-label="Clientes Pollux">
            {TRUST_LOGOS.map(({ name, image }) => (
              <img key={name} src={image.url} alt={`Logo ${name}`} width={100} height={40} className="h-9 w-full scale-110 object-contain opacity-80" loading="lazy" />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {t.hero.markers.map((m) => (
              <span
                key={m}
                className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase"
              >
                <span className="h-1.5 w-1.5 bg-primary" />
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
      {hasNextSection && <button
        type="button"
        onClick={goToNextSection}
        className="fixed left-1/2 -translate-x-1/2 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[55] inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/40 bg-background/95 px-4 py-3 text-[11px] font-semibold text-foreground shadow-lg transition-colors hover:border-primary hover:text-primary md:left-auto md:right-6 md:bottom-6 md:translate-x-0"
      >
        {t.nav.nextSection} <ChevronDown className="h-4 w-4 text-primary" />
      </button>}
    </>
  );
}
