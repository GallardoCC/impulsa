"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ServiceId, SpeciesId } from "./data";

/** Lo elegido en “¿Quién viene?” y en los servicios llega ya marcado a la reserva. */
interface Visit {
  species: SpeciesId;
  setSpecies: (id: SpeciesId) => void;
  service: ServiceId | "";
  setService: (id: ServiceId | "") => void;
}

const VisitContext = createContext<Visit | null>(null);

export function VisitProvider({ children }: { children: React.ReactNode }) {
  const [species, setSpecies] = useState<SpeciesId>("perro");
  const [service, setService] = useState<ServiceId | "">("");
  const value = useMemo(
    () => ({ species, setSpecies, service, setService }),
    [species, service],
  );
  return <VisitContext.Provider value={value}>{children}</VisitContext.Provider>;
}

export function useVisit() {
  const value = useContext(VisitContext);
  if (!value) throw new Error("useVisit necesita VisitProvider");
  return value;
}
