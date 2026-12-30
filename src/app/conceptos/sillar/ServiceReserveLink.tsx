"use client";

import Link from "next/link";
import styles from "./sillar.module.css";

/** Baja a la reserva con el servicio ya elegido. Sin JavaScript sigue siendo un enlace normal. */
export function ServiceReserveLink({ id, title }: { id: string; title: string }) {
  return (
    <Link
      href="#reserva"
      className={styles.serviceLink}
      onClick={() => window.dispatchEvent(new CustomEvent("sillar:servicio", { detail: id }))}
    >
      Reservar<span className={styles.srOnly}> {title}</span>
    </Link>
  );
}
