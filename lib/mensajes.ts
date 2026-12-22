import type { Animo } from "./tipos";

export function saludo(hora: number): string {
  if (hora >= 5 && hora < 12) return "Buenos días";
  if (hora >= 12 && hora < 20) return "Buenas tardes";
  return "Buenas noches";
}

export function diaCompleto(hechos: number, total: number): boolean {
  return total > 0 && hechos === total;
}

export function animoNubi(hechos: number, total: number): Animo {
  if (diaCompleto(hechos, total)) return "feliz";
  return hechos === 0 ? "curioso" : "normal";
}

export function fraseNubi(hechos: number, total: number): string {
  const animo = animoNubi(hechos, total);
  if (animo === "feliz") return "¡día perfecto!";
  if (animo === "curioso") return "¿empezamos?";
  const faltan = total - hechos;
  return faltan === 1 ? "¡te falta 1!" : `¡te faltan ${faltan}!`;
}

export function porcentaje(hechos: number, total: number): number {
  return total > 0 ? Math.round((hechos / total) * 100) : 0;
}

export function mensajeProgreso(hechos: number, total: number): string {
  if (total === 0) return "Agrega tu primer hábito.";
  if (hechos === total) return "Día perfecto. Tu cajita está lista.";
  if (hechos === 0) return "Empieza por el más fácil.";
  if (hechos < total / 2) return "Buen comienzo, sigue así.";
  return "Vas por la mitad, la cajita está cerca.";
}

export function animoChaqueta(puestos: number, espacios: number): Animo {
  if (puestos === espacios) return "feliz";
  return puestos === 0 ? "curioso" : "normal";
}

export function fraseChaqueta(puestos: number, espacios: number): string {
  const animo = animoChaqueta(puestos, espacios);
  if (animo === "feliz") return "¡chaqueta llena!";
  if (animo === "curioso") return "¿prendemos uno?";
  const quedan = espacios - puestos;
  return quedan === 1 ? "¡queda 1 espacio!" : `¡quedan ${quedan} espacios!`;
}
