import { Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/sitio/Footer";
import { Header } from "@/components/sitio/Header";
import { SmoothScroll } from "@/lib/motion";
import "./sitio.css";

const font = Space_Grotesk({ subsets: ["latin"], variable: "--font", display: "swap" });

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`sitio ${font.variable}`}>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <SmoothScroll />
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </div>
  );
}
