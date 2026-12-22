import { sumarDias, ultimosDias } from "./fechas";
import type { Fecha, Hito, Material, Registro } from "./tipos";

export const HITOS: readonly Hito[] = [3, 7, 14, 30];

export const MATERIAL_POR_HITO: Record<Hito, Material> = {
  3: "cobre",
  7: "plata",
  14: "oro",
  30: "diamante",
};

export function fechasDe(
  registros: readonly Registro[],
  habitoId: string,
): Set<Fecha> {
  return new Set(
    registros.filter((r) => r.habitoId === habitoId).map((r) => r.fecha),
  );
}

/** Días seguidos hasta ayer, más hoy si ya está hecho. */
export function calcularRacha(fechas: ReadonlySet<Fecha>, hoy: Fecha): number {
  let racha = fechas.has(hoy) ? 1 : 0;
  for (let f = sumarDias(hoy, -1); fechas.has(f); f = sumarDias(f, -1)) racha++;
  return racha;
}

/** Primer hito mayor que la racha, o null si ya se alcanzaron todos. */
export function proximoHito(racha: number): Hito | null {
  return HITOS.find((h) => h > racha) ?? null;
}

export interface DiaSemana {
  fecha: Fecha;
  hecho: boolean;
}

/** Los últimos 7 días; el último es hoy. */
export function semana(fechas: ReadonlySet<Fecha>, hoy: Fecha): DiaSemana[] {
  return ultimosDias(hoy, 7).map((fecha) => ({
    fecha,
    hecho: fechas.has(fecha),
  }));
}
