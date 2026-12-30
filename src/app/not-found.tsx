import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeContent: "center", gap: "1rem", padding: "2rem", background: "#060607", color: "#f4f4f5", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
      <h1 style={{ margin: 0 }}>Esta página no existe</h1>
      <p style={{ margin: 0 }}>
        <Link href="/" style={{ color: "inherit" }}>
          Ir al inicio de IMPULSA AI
        </Link>
      </p>
    </main>
  );
}
