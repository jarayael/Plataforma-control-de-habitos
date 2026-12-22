import type { Fecha } from "./tipos";

const DIAS = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];
const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

/** YYYY-MM-DD según la hora local (toISOString daría la fecha en UTC). */
export function aFecha(d: Date): Fecha {
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Mediodía local, para que el cambio de hora no mueva el día. */
function aDate(fecha: Fecha): Date {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia, 12);
}

export function sumarDias(fecha: Fecha, n: number): Fecha {
  const d = aDate(fecha);
  d.setDate(d.getDate() + n);
  return aFecha(d);
}

/** Los últimos `n` días en orden, terminando en `hasta`. */
export function ultimosDias(hasta: Fecha, n: number): Fecha[] {
  return Array.from({ length: n }, (_, i) => sumarDias(hasta, i - n + 1));
}

/** "sábado 28 de noviembre" */
export function fechaLarga(fecha: Fecha): string {
  const d = aDate(fecha);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`.toLowerCase();
}

/** "sáb" */
export function diaCorto(fecha: Fecha): string {
  return DIAS[aDate(fecha).getDay()].slice(0, 3).toLowerCase();
}

/** "Sábado 28 · Noviembre" */
export function etiquetaFecha(fecha: Fecha): string {
  const d = aDate(fecha);
  return `${DIAS[d.getDay()]} ${d.getDate()} · ${MESES[d.getMonth()]}`;
}
