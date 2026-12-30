import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import s from "./nitida.module.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-nitida-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-nitida-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nítida, odontología digital (concepto de diseño)",
  description:
    "Concepto de diseño web para una clínica odontológica ficticia: alineadores transparentes, escaneo intraoral y blanqueamiento para adultos.",
  robots: { index: false },
};

export default function NitidaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${s.root} ${display.variable} ${body.variable}`}>{children}</div>;
}
