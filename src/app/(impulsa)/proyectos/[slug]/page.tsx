import { SITE_URL } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? { title: `${p.title} | IMPULSA AI`, description: p.summary, alternates: { canonical: `${SITE_URL}/proyectos/${slug}/` } }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const tall = p.shots.some((s) => s.h > s.w);
  return (
    <article className="case">
      <div className="wrap">
        <Link href="/#proyectos" className="case__back">
          Todos los proyectos
        </Link>
        <h1>{p.title}</h1>
        <p className="case__summary">{p.summary}</p>
        <dl className="case__meta">
          <div>
            <dt>Categoría</dt>
            <dd>{p.category}</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>{p.status}</dd>
          </div>
          <div>
            <dt>Tecnologías</dt>
            <dd translate="no">{p.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>
      {p.shots.length > 0 && (
        <div className={`wrap case__shots ${tall ? "case__shots--tall" : ""}`}>
          {p.shots.map((s, n) => (
            <img key={s.src} src={asset(s.src)} alt={s.alt} width={s.w} height={s.h} loading={n ? "lazy" : undefined} />
          ))}
        </div>
      )}
      <div className="wrap case__body">
        <section>
          <h2>Objetivo</h2>
          <p>{p.goal}</p>
        </section>
        <section>
          <h2>Funcionalidades</h2>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        {p.note && <p className="case__note">{p.note}</p>}
      </div>
      <div className="wrap case__next">
        <span>Siguiente proyecto</span>
        <Link href={`/proyectos/${next.slug}/`}>{next.title}</Link>
      </div>
    </article>
  );
}
