import type { Metadata } from "next";
import { About } from "@/components/sitio/About";
import { Concepts } from "@/components/sitio/Concepts";
import { Contact } from "@/components/sitio/Contact";
import { Hero } from "@/components/sitio/Hero";
import { Process } from "@/components/sitio/Process";
import { Projects } from "@/components/sitio/Projects";
import { Services } from "@/components/sitio/Services";
import { site } from "@/data/site";

const title = "IMPULSA AI | Páginas web, sistemas y agentes de IA para empresas";
const description = "Equipo de desarrollo en Lima. Páginas web, sistemas, bots, automatizaciones y agentes de inteligencia artificial para empresas del Perú.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://gallardocc.github.io/impulsa/" },
  openGraph: {
    title,
    description,
    url: "https://gallardocc.github.io/impulsa/",
    siteName: site.name,
    locale: "es_PE",
    type: "website",
    images: [{ url: "https://gallardocc.github.io/impulsa/img/compartir.jpg", width: 1200, height: 630, alt: "IMPULSA AI" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: "https://gallardocc.github.io/impulsa/",
  logo: "https://gallardocc.github.io/impulsa/marca/isotipo.svg",
  description,
  areaServed: "PE",
  contactPoint: { "@type": "ContactPoint", telephone: site.phone, email: site.email, contactType: "sales", availableLanguage: "es" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <About />
      <Services />
      <Concepts />
      <Projects />
      <Process />
      <Contact />
    </>
  );
}
