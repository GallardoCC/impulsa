"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS } from "./data";
import s from "./nitida.module.css";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1000px)");
    const close = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", close);
    return () => {
      wide.removeEventListener("change", close);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const open = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const unlock = () => {
    document.documentElement.style.overflow = "";
  };
  const close = () => {
    unlock();
    dialog.current?.close();
  };

  return (
    <header className={s.header}>
      <a href="#inicio" className={s.brand} translate="no">
        nítida
      </a>
      <nav className={s.nav} aria-label="Principal">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#reserva" className={`${s.btn} ${s.btnWhite} ${s.headerCta}`}>
        Reservar cita
      </a>
      <button type="button" className={s.menuBtn} aria-haspopup="dialog" onClick={open}>
        Menú
      </button>

      <dialog ref={dialog} className={s.menu} aria-label="Menú" onClose={unlock} data-lenis-prevent>
        <div className={s.menuTop}>
          <span className={s.brand} translate="no">
            nítida
          </span>
          <button type="button" className={s.menuBtn} onClick={close}>
            Cerrar
          </button>
        </div>
        <nav className={s.menuNav} aria-label="Menú móvil">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#reserva" className={`${s.btn} ${s.btnMint}`} onClick={close}>
          Reservar cita
        </a>
      </dialog>
    </header>
  );
}
