import { NIVELES } from "./pines";
import { HITOS, MATERIAL_POR_HITO } from "./racha";
import type { Hito, Material, Pin } from "./tipos";

export interface Celebracion {
  etiqueta: string;
  frase: string;
  /** El siguiente nivel; null en los especiales, que no tienen niveles. */
  pie: string | null;
  /** Qué fondo y efectos usar. */
  efectos: Material;
}

const FRASES: Record<Hito, string> = {
  3: "3 días seguidos. Así empiezan las rachas.",
  7: "Una semana completa sin fallar.",
  14: "Dos semanas. Ya es parte de tu día.",
  30: "30 días seguidos. Completaste la serie.",
};

export function celebracionDe(pin: Pin): Celebracion {
  if (!pin.hito)
    return {
      etiqueta: "Pin especial",
      frase: "Completaste todos tus hábitos de hoy.",
      pie: null,
      efectos: "oro",
    };
  const siguiente = HITOS.find((h) => h > pin.hito!);
  return {
    etiqueta: `Nivel ${NIVELES[pin.material].nivel} · ${pin.material}`,
    frase: FRASES[pin.hito],
    pie: siguiente
      ? `Siguiente: ${MATERIAL_POR_HITO[siguiente]}, a los ${siguiente} días`
      : "Nivel máximo",
    efectos: pin.material,
  };
}
