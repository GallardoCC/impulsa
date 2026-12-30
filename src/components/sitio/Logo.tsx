import { asset } from "@/lib/asset";

export function Logo({ height = 30, priority = false }: { height?: number; priority?: boolean }) {
  return (
    <img
      src={asset("/marca/logo-blanco.webp")}
      alt="IMPULSA AI"
      width={Math.round((900 / 193) * height)}
      height={height}
      style={{ height, width: "auto" }}
      fetchPriority={priority ? "high" : undefined}
      translate="no"
    />
  );
}
