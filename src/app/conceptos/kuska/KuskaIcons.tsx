import type { SpeciesId } from "./data";

/** Huella dibujada en una caja de 24x24. La comparten el logotipo y el camino. */
export function PawShape() {
  return (
    <>
      <ellipse cx="4.6" cy="11" rx="2.3" ry="3" transform="rotate(-22 4.6 11)" />
      <ellipse cx="9.2" cy="5.6" rx="2.4" ry="3.3" transform="rotate(-7 9.2 5.6)" />
      <ellipse cx="14.8" cy="5.6" rx="2.4" ry="3.3" transform="rotate(7 14.8 5.6)" />
      <ellipse cx="19.4" cy="11" rx="2.3" ry="3" transform="rotate(22 19.4 11)" />
      <path d="M12 11.2c3.3 0 6.3 3.6 6.3 6.9 0 2.4-1.7 3.7-3.6 3.7-1.1 0-1.7-.5-2.7-.5s-1.6.5-2.7.5c-1.9 0-3.6-1.3-3.6-3.7 0-3.3 3-6.9 6.3-6.9Z" />
    </>
  );
}

export function Paw({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <PawShape />
    </svg>
  );
}

const PETROL = "#0D3B44";

/** Caras simples de perro, gato y conejo. */
export function Face({ species, className }: { species: SpeciesId; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 96" aria-hidden="true">
      {species === "perro" && (
        <>
          <rect x="22" y="18" width="52" height="66" rx="26" fill="#FFD6DC" />
          <path d="M48 18h0c14.4 0 26 11.6 26 26v6c-12 0-20-8-20-20V18Z" fill={PETROL} />
          <path d="M26 20C12 16 4 30 8 52c1 6 12 6 14-1Z" fill={PETROL} />
          <path d="M70 20c14-4 22 10 18 32-1 6-12 6-14-1Z" fill={PETROL} />
          <circle cx="37" cy="46" r="4" fill={PETROL} />
          <circle cx="60" cy="46" r="4" fill="#fff" />
          <ellipse cx="48" cy="60" rx="8" ry="6" fill={PETROL} />
          <path d="M43 71h10v5a5 5 0 0 1-10 0Z" fill="#C94F66" />
        </>
      )}
      {species === "gato" && (
        <>
          <path d="M14 12l22 14h24l22-14v42c0 18-14 30-34 30S14 72 14 54Z" fill="#F0913A" />
          <path d="M48 56c12 0 20 8 20 17-5 7-12 11-20 11s-15-4-20-11c0-9 8-17 20-17Z" fill="#fff" />
          <path d="M43 26h10l-5 17Z" fill="#fff" />
          <circle cx="33" cy="50" r="4" fill={PETROL} />
          <circle cx="63" cy="50" r="4" fill={PETROL} />
          <path d="M43 61h10l-5 6Z" fill={PETROL} />
        </>
      )}
      {species === "conejo" && (
        <>
          <rect x="24" y="2" width="18" height="52" rx="9" fill="#D9A25C" transform="rotate(-7 33 28)" />
          <rect x="54" y="2" width="18" height="52" rx="9" fill="#D9A25C" transform="rotate(7 63 28)" />
          <rect x="29" y="9" width="8" height="36" rx="4" fill="#FFD6DC" transform="rotate(-7 33 28)" />
          <rect x="59" y="9" width="8" height="36" rx="4" fill="#FFD6DC" transform="rotate(7 63 28)" />
          <ellipse cx="48" cy="64" rx="29" ry="25" fill="#D9A25C" />
          <circle cx="34" cy="60" r="4" fill={PETROL} />
          <circle cx="62" cy="60" r="4" fill={PETROL} />
          <path d="M44 67h8l-4 5Z" fill={PETROL} />
          <path d="M44 76h8v6h-8Z" fill="#fff" />
        </>
      )}
    </svg>
  );
}

/** Felpudo de la entrada: aquí termina el camino de huellas. */
export function Doormat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 132" aria-hidden="true">
      <path
        d="M6 22v88M14 22v88M306 22v88M314 22v88"
        stroke={PETROL}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />
      <rect x="18" y="10" width="284" height="112" rx="14" fill={PETROL} />
      <rect x="30" y="22" width="260" height="88" rx="6" fill="none" stroke="#FFD6DC" strokeWidth="3" />
      <g fill="#FFD6DC">
        <path d="M84 36c10 0 14 9 13 19-1 8-3 12-3 17H76c0-6-4-11-4-19 0-10 4-17 12-17ZM76 77h18v6a9 9 0 0 1-18 0Z" />
        <path d="M122 36c-10 0-14 9-13 19 1 8 3 12 3 17h18c0-6 4-11 4-19 0-10-4-17-12-17ZM112 77h18v6a9 9 0 0 1-18 0Z" />
      </g>
      <g fill="#FFB91A">
        <g transform="translate(176 36) scale(1.5)">
          <PawShape />
        </g>
        <g transform="translate(220 54) scale(1.5)">
          <PawShape />
        </g>
      </g>
    </svg>
  );
}

/** Plano inventado: ninguna calle corresponde a un lugar real. */
export function SampleMap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 320" role="img" aria-label="Plano ilustrado de ejemplo, sin calles reales">
      <rect width="520" height="320" fill="#174F5A" />
      <path d="M-10 86 530 40M-10 236l540-34M150-10l40 340M372-10l-24 340" stroke="#0D3B44" strokeWidth="24" />
      <path d="M212 88l138-12-7 110-119 8Z" fill="#2F7D4F" />
      <g fill="#FFD6DC">
        <circle cx="244" cy="116" r="11" />
        <circle cx="318" cy="104" r="13" />
        <circle cx="308" cy="160" r="10" />
      </g>
      <path d="M394 74l96-8 6 100-108 8Z" fill="#1F5E6A" />
      <path d="M24 108l112-10 12 104-124 8Z" fill="#1F5E6A" />
      <circle cx="262" cy="224" r="40" fill="#FFB91A" />
      <g fill="#0D3B44" transform="translate(238 199) scale(2)">
        <PawShape />
      </g>
    </svg>
  );
}
