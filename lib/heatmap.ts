import { ultimosDias } from "./fechas";
import type { Fecha, Habito, Registro } from "./tipos";

export type Nivel = 0 | 1 | 2 | 3;

export interface Celda {
  fecha: Fecha;
  hechos: number;
  total: number;
  nivel: Nivel;
}

/** 0 = nada, y luego un nivel por cada tercio de los hábitos del día. */
export function nivelDe(hechos: number, total: number): Nivel {
  if (hechos <= 0 || total <= 0) return 0;
  if (hechos * 3 <= total) return 1;
  if (hechos * 3 <= total * 2) return 2;
  return 3;
}

/** 12 semanas de 7 días en orden; la última celda es hoy. */
export function heatmap(
  habitos: readonly Habito[],
  registros: readonly Registro[],
  hoy: Fecha,
  semanas = 12,
): Celda[] {
  const porDia = new Map<Fecha, Set<string>>();
  for (const { fecha, habitoId } of registros)
    porDia.set(fecha, (porDia.get(fecha) ?? new Set()).add(habitoId));

  return ultimosDias(hoy, semanas * 7).map((fecha) => {
    const cumplidos = porDia.get(fecha);
    const hechos = cumplidos?.size ?? 0;
    // Un hábito nuevo no empeora los días anteriores a su creación, pero sí
    // cuenta en los que se marcaron después.
    const total = habitos.filter(
      (h) => h.creadoEn <= fecha || cumplidos?.has(h.id),
    ).length;
    return { fecha, hechos, total, nivel: nivelDe(hechos, total) };
  });
}
