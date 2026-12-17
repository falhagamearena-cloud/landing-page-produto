import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import {
  Applications,
  Authority,
  Clients,
  Faq,
  Outcome,
  Problem,
  Shift,
} from "@/components/site/Sections";
import { Footer, MobileCta, Simulator } from "@/components/site/Convert";
import { ContactFormModal } from "@/components/site/ContactForm";
import { LanguageProvider } from "@/lib/i18n";

const TITLE = "Pollux RaaS | Automação robótica por mensalidade, sem CAPEX";
const DESCRIPTION =
  "Automação como serviço para a indústria: robôs, implantação, suporte e manutenção em uma mensalidade previsível. 30+ anos e 2.000+ projetos Pollux.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => track("pageview"), []);
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Problem />
          <Simulator />
          <Shift />
          <Outcome />
          <Applications />
          <Clients />
          <Faq />
          <Authority />
        </main>
        <Footer />
        <MobileCta />
        <ContactFormModal />
      </div>
    </LanguageProvider>
  );
}
