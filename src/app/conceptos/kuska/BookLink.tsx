"use client";

import Link from "next/link";
import type { ServiceId } from "./data";
import { useVisit } from "./KuskaContext";

export function BookLink({
  service,
  className,
  children,
}: {
  service: ServiceId;
  className?: string;
  children: React.ReactNode;
}) {
  const { setService } = useVisit();
  return (
    <Link href="#reserva" className={className} onClick={() => setService(service)}>
      {children}
    </Link>
  );
}
