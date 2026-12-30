import type { Metadata } from "next";
import { Marcellus, Figtree } from "next/font/google";
import styles from "./sillar.module.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sillar-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sillar-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sillar, clínica odontológica en Arequipa (concepto) | IMPULSA AI",
  description:
    "Concepto de diseño web de IMPULSA AI: una clínica odontológica ficticia inspirada en los arcos y la piedra blanca de Arequipa.",
  robots: { index: false },
};

export default function SillarLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${marcellus.variable} ${figtree.variable} ${styles.root}`}>
      {children}
    </div>
  );
}
