import Link from "next/link";

/** Aviso obligatorio en los tres conceptos: no son clientes reales. */
export function ConceptRibbon({ background, color }: { background: string; color: string }) {
  return (
    <div className="concept-ribbon" style={{ background, color }}>
      <span>Concepto demostrativo de diseño web. La clínica, el equipo y los testimonios son ficticios.</span>
      <Link prefetch={false} href="/#conceptos">Volver a IMPULSA AI</Link>
    </div>
  );
}
