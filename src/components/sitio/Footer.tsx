import Link from "next/link";
import { nav, site } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Logo height={34} />
          <p>{site.tagline}</p>
        </div>
        <nav aria-label="Pie de página">
          {nav.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/privacidad/">Privacidad</Link>
        </nav>
        <div className="footer__contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram.url} target="_blank" rel="noreferrer">
            Instagram {site.instagram.user}
          </a>
          <span>{site.city}</span>
        </div>
      </div>
    </footer>
  );
}
