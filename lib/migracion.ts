import { chaquetaVacia, ESPACIOS, MODELOS, ordenarChaqueta } from "./chaqueta";
import { MATERIAL_POR_HITO } from "./racha";
import type { Chaqueta, Datos, Hito, Pin } from "./tipos";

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

/** Los pines de la primera versión decían ellos mismos si iban puestos. */
type PinGuardado = Pin & { enChaqueta?: unknown };

/** Chaqueta para datos sin ella: los pines puestos, en los primeros espacios. */
export function chaquetaInicial(
  pines: readonly { id: string; enChaqueta?: unknown }[],
): Chaqueta {
  const vacia = chaquetaVacia();
  const puestos = pines.filter((p) => p.enChaqueta === true).map((p) => p.id);
  return {
    ...vacia,
    espacios: [...puestos, ...vacia.espacios].slice(0, ESPACIOS),
  };
}

/** Pone al día los datos leídos del navegador. */
export function migrar(datos: Datos): Datos {
  const guardada = datos.chaqueta as Chaqueta | undefined;
  const legible =
    MODELOS.some((m) => m.id === guardada?.modelo) &&
    Array.isArray(guardada?.espacios);
  const chaqueta = legible ? guardada! : chaquetaInicial(datos.pines);
  const pines = datos.pines.map((guardado: PinGuardado) => {
    const pin = { ...guardado };
    delete pin.enChaqueta;
    pin.material = migrarMaterial(pin.material, pin.hito) as Pin["material"];
    return pin;
  });
  return { ...datos, pines, chaqueta: ordenarChaqueta(chaqueta, pines) };
}
