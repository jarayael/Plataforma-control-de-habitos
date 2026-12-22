import { MATERIAL_POR_HITO } from "./racha";
import type { Datos, Hito } from "./tipos";

/** Materiales de la primera versión. "oro" no cambia en los pines sin hito. */
const MATERIAL_ANTIGUO: Record<string, string> = {
  carton: "cobre",
  metal: "plata",
  esmalte: "oro",
};

/**
 * Material actual de un pin guardado. Con hito manda el hito, porque "oro" era
 * el pin de 30 días y ahora es el de 14. Repetirla no cambia el resultado.
 */
export function migrarMaterial(material: unknown, hito: unknown): unknown {
  if (typeof hito === "number" && Object.hasOwn(MATERIAL_POR_HITO, hito))
    return MATERIAL_POR_HITO[hito as Hito];
  if (typeof material === "string" && Object.hasOwn(MATERIAL_ANTIGUO, material))
    return MATERIAL_ANTIGUO[material];
  return material;
}

/** Pone al día los datos leídos del navegador. */
export function migrar(datos: Datos): Datos {
  return {
    ...datos,
    pines: datos.pines.map((p) => ({
      ...p,
      material: migrarMaterial(p.material, p.hito) as typeof p.material,
    })),
  };
}
