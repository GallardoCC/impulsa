import type { Metadata } from "next";
import { Gabarito, Nunito_Sans } from "next/font/google";
import styles from "./kuska.module.css";

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-kuska-display",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-kuska-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kuska, clínica veterinaria (concepto de diseño)",
  description:
    "Concepto demostrativo de diseño web para una clínica veterinaria ficticia en el Perú donde la mascota y su familia pasan juntos por cada consulta.",
  robots: { index: false },
};

export default function KuskaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${styles.kuska} ${gabarito.variable} ${nunitoSans.variable}`}>
      {children}
    </div>
  );
}
