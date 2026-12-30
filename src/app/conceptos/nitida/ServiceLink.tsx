"use client";

import { selectService } from "./BookingForm";
import type { ServiceId } from "./data";

export function ServiceLink({ id, name }: { id: ServiceId; name: string }) {
  return (
    <a href="#reserva" onClick={() => selectService(id)} aria-label={`Reservar: ${name}`}>
      Reservar
    </a>
  );
}
