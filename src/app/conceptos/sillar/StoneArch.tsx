import styles from "./sillar.module.css";

/** Aparejo del arco: dovelas y sillares dibujados alrededor del vano del hero. Unidades: ancho del vano = 100. */
const R = 50;
const OUT = 69;
const N = 11;
const COURSE = 23;
const f = (n: number) => n.toFixed(2);

const voussoirs = Array.from({ length: N + 1 }, (_, i) => {
  const a = Math.PI - (Math.PI * i) / N;
  // La clave (la dovela central) sobresale un poco, como en los portales arequipeños.
  const out = i === (N - 1) / 2 || i === (N + 1) / 2 ? OUT + 7 : OUT;
  return { a, out };
});
const pt = (a: number, r: number) => `${f(50 + r * Math.cos(a))} ${f(50 - r * Math.sin(a))}`;

const joints = voussoirs.map(({ a, out }) => `M${pt(a, R)}L${pt(a, out)}`).join("");
const k0 = voussoirs[(N - 1) / 2].a;
const k1 = voussoirs[(N + 1) / 2].a;
const ring = `M${pt(Math.PI, OUT)}A${OUT} ${OUT} 0 0 1 ${pt(k0, OUT)}M${pt(k0, OUT + 7)}L${pt(k1, OUT + 7)}M${pt(k1, OUT)}A${OUT} ${OUT} 0 0 1 ${pt(0, OUT)}`;

const rows = Array.from({ length: 14 }, (_, i) => i - 4);
const wall = rows
  .map((row) => {
    const y = 50 + row * COURSE;
    // Altura sobre la imposta: ahí las hiladas mueren contra el trasdós del arco.
    const cut = (yy: number) => (yy >= 50 ? OUT : 50 - yy < OUT ? Math.sqrt(OUT * OUT - (50 - yy) ** 2) : 0);
    const c = cut(y);
    const top = `M-190 ${y}H${f(50 - c)}M${f(50 + c)} ${y}H290`;
    const off = row % 2 ? 0 : 27;
    const verticals = [-1, 1]
      .flatMap((side) =>
        [0, 1, 2, 3].map((n) => {
          const x = 50 + side * (OUT + 20 + off + n * 54);
          return `M${x} ${y}V${y + COURSE}`;
        }),
      )
      .join("");
    const jamb = y >= 50 ? `M${50 - OUT} ${y}V${y + COURSE}M${50 + OUT} ${y}V${y + COURSE}M${50 - OUT} ${y}H0M100 ${y}H${50 + OUT}` : "";
    return top + verticals + jamb;
  })
  .join("");

/** Filo del vano: separa la piedra clara de la sala, que también es blanca. */
const INTRADOS = "M0 350V50A50 50 0 0 1 100 50V350";

export function StoneArch() {
  return (
    <svg className={styles.stone} viewBox="-190 -42 480 392" fill="none" aria-hidden="true" data-hero-stone>
      <path d={wall + joints + ring} stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <path d={INTRADOS} stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
