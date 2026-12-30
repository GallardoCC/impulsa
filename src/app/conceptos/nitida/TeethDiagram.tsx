import type { CaseId } from "./data";
import s from "./nitida.module.css";

const UPPER = [62, 58, 74, 74, 58, 62];
const LOWER = [54, 50, 48, 48, 50, 54];

type Move = [x: number, y: number, rotate: number];

const POSES: Record<CaseId, { upper: Move[]; lower: Move[] }> = {
  apinamiento: {
    upper: [[22, -4, 9], [20, 12, -13], [8, 0, 9], [-8, 5, -7], [-24, -8, 15], [-20, 5, -9]],
    lower: [[16, 2, -9], [14, -9, 13], [2, 5, -11], [0, -6, 9], [-12, 5, -14], [-16, -3, 8]],
  },
  espacios: {
    upper: [[-26, 0, -2], [-22, 0, 2], [-11, 0, -2], [11, 0, 2], [22, 0, -2], [26, 0, 2]],
    lower: [[-20, 0, 0], [-15, 0, 0], [-6, 0, 0], [6, 0, 0], [15, 0, 0], [20, 0, 0]],
  },
  mordida: {
    upper: [[0, 20, 0], [0, 30, 0], [0, 38, 0], [0, 38, 0], [0, 30, 0], [0, 20, 0]],
    lower: [[0, -12, 0], [0, -18, 0], [0, -22, 0], [0, -22, 0], [0, -18, 0], [0, -12, 0]],
  },
  color: { upper: Array(6).fill([0, 0, 0]), lower: Array(6).fill([0, 0, 0]) },
};

const TONES = ["#ffffff", "#f3f0ff", "#e4e3ff", "#cfd1ff", "#b7bbff", "#9ea4ff"];

const tooth = (w: number, h: number) =>
  `M${w * 0.16} ${h * 0.1}Q${w * 0.5} ${-h * 0.08} ${w * 0.84} ${h * 0.1}C${w * 0.98} ${h * 0.4} ${w} ${h * 0.7} ${w * 0.95} ${h * 0.9}Q${w * 0.92} ${h} ${w * 0.78} ${h}L${w * 0.22} ${h}Q${w * 0.08} ${h} ${w * 0.05} ${h * 0.9}C0 ${h * 0.7} ${w * 0.02} ${h * 0.4} ${w * 0.16} ${h * 0.1}Z`;

function Row({ widths, h, y, moves, flip, tones }: {
  widths: number[];
  h: number;
  y: number;
  moves: Move[];
  flip?: boolean;
  tones: boolean;
}) {
  const start = 250 - widths.reduce((a, b) => a + b, 0) / 2;
  return widths.map((w, i) => {
    const x = start + widths.slice(0, i).reduce((a, b) => a + b, 0);
    const [mx, my, r] = moves[i];
    return (
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className={s.tooth} style={{ transform: `translate(${mx}px, ${my}px) rotate(${r}deg)` }}>
          <path
            d={tooth(w, h)}
            transform={flip ? `translate(0 ${h}) scale(1 -1)` : undefined}
            style={{ fill: tones ? TONES[i] : "#fff" }}
          />
        </g>
      </g>
    );
  });
}

export function TeethDiagram({ id, label }: { id: CaseId; label: string }) {
  const pose = POSES[id];
  return (
    <svg viewBox="0 0 500 330" role="img" aria-label={label}>
      <Row widths={LOWER} h={100} y={176} moves={pose.lower} flip tones={id === "color"} />
      <Row widths={UPPER} h={122} y={46} moves={pose.upper} tones={id === "color"} />
    </svg>
  );
}
