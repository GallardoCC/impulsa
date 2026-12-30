"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const links = [...nav, { label: "Contacto", href: "/#contacto" }];

  return (
    <header className="header">
      <div className="header__bar">
        <Link href="/" className="header__logo" aria-label="IMPULSA AI, inicio">
          <Logo priority />
        </Link>
        <nav className="header__nav" aria-label="Principal">
          {nav.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/#contacto" className="btn btn--metal btn--sm header__cta">
          Cuéntenos su proyecto
        </Link>
        <button
          ref={toggle}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>
      <nav id="menu" className="menu" aria-label="Menú móvil" hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
