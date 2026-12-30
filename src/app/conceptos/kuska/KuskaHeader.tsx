"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "./data";
import { Paw } from "./KuskaIcons";
import styles from "./kuska.module.css";

export function KuskaHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const wide = window.matchMedia("(min-width: 1121px)");
    const onWide = () => wide.matches && setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="#inicio" className={styles.brand} onClick={closeMenu}>
          <Paw className={styles.brandMark} />
          <span translate="no">kuska</span>
        </Link>

        <nav className={styles.navDesktop} aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <Link href="#reserva" className={styles.headerCta}>
            Reservar cita
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="kuska-menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((prev) => !prev)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="kuska-menu-movil"
          className={styles.mobileDrawer}
          aria-label="Menú móvil"
          onBlur={(event) => {
            const next = event.relatedTarget;
            if (next && !event.currentTarget.contains(next) && next !== toggleRef.current) setOpen(false);
          }}
        >
          <div className={styles.mobileDrawerLinks}>
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                ref={idx === 0 ? firstLinkRef : undefined}
                href={item.href}
                className={styles.mobileNavLink}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#reserva"
              className={styles.mobileDrawerCta}
              onClick={closeMenu}
            >
              Reservar cita
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
