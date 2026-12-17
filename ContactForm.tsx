import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5511945359499";
const OPEN_EVENT = "pollux:open-contact-form";
const FORM_ID = "4e15cc87-17df-4b7f-a195-24a462941232";
const PORTAL_ID = "50805819";
const REGION = "na1";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function openContactForm() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function ContactFormModal() {
  const [open, setOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const fired = useRef(false);

  // O contêiner do formulário só entra no DOM depois da hidratação: assim o
  // script de embed do HubSpot não mexe no HTML antes do React terminar de
  // preparar a página.
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      track("form_open");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    fired.current = false;
    setBlocked(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Load the developer embed only after hydration and contact intent.
    // The already-mounted host is present before the script scans the DOM.
    if (!document.getElementById("hs-forms-developer-embed")) {
      const script = document.createElement("script");
      script.id = "hs-forms-developer-embed";
      script.src = "https://js.hsforms.net/forms/embed/developer/50805819.js";
      script.defer = true;
      document.body.appendChild(script);
    }

    const host = hostRef.current;
    let frame: HTMLIFrameElement | null = null;

    function fire() {
      if (fired.current) return;
      fired.current = true;
      track("form_submit");
      // Sinaliza ao GTM que o formulário foi enviado com sucesso, antes do WhatsApp.
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "hubspot-form-success" });
      const w = window.open(WHATSAPP_URL, "_blank");
      if (w) {
        try {
          w.opener = null;
        } catch {
          /* keep the tab as-is */
        }
      } else {
        setBlocked(true);
      }
    }

    // O embed nativo do HubSpot envia o formulário para um iframe oculto.
    // A primeira carga desse iframe é "about:blank"; a seguinte é a resposta
    // do envio — é esse o sinal de que o formulário foi enviado com sucesso.
    function onFrameLoad() {
      if (!frame) return;
      let navigated = false;
      try {
        const doc = frame.contentDocument;
        navigated = !doc || doc.URL !== "about:blank";
      } catch {
        navigated = true; // resposta cross-origin: o iframe navegou
      }
      if (navigated) fire();
    }

    function attach() {
      const found = host?.querySelector<HTMLIFrameElement>(
        'iframe[name^="submission_handler_"]',
      );
      if (found && found !== frame) {
        frame?.removeEventListener("load", onFrameLoad);
        frame = found;
        frame.addEventListener("load", onFrameLoad);
      }
    }

    const observer = new MutationObserver(attach);
    if (host) observer.observe(host, { childList: true, subtree: true });
    attach();

    return () => {
      document.body.style.overflow = prev;
      observer.disconnect();
      frame?.removeEventListener("load", onFrameLoad);
    };
  }, [open]);

  return (
    <div
      className={
        open
          ? "fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          : "hidden"
      }
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Formulário de contato"
    >
      <div
        className="relative flex w-full max-w-xl flex-col border border-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-accent"
        >
          <X className="h-4 w-4" />
        </button>
        {blocked && (
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-primary px-4 py-3 text-[12px] font-bold tracking-[0.14em] text-primary-foreground uppercase"
          >
            Falar no WhatsApp agora
          </a>
        )}
        {mounted && (
          <div
            ref={hostRef}
            className="hs-form-html h-[80vh] max-h-[760px] w-full overflow-y-auto bg-white"
            data-region={REGION}
            data-form-id={FORM_ID}
            data-portal-id={PORTAL_ID}
          />
        )}
      </div>
    </div>
  );
}
