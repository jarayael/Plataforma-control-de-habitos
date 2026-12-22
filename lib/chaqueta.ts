import modelos from "./chaquetas.json";
import type { Chaqueta, Datos, ModeloChaqueta, Pin } from "./tipos";

interface Espacio {
  /** Centro del pin, en el viewBox de la chaqueta. */
  x: number;
  y: number;
  giro: number;
}

export interface Modelo {
  id: ModeloChaqueta;
  nombre: string;
  espacios: Espacio[];
}

/** Copiado de docs/diseno/datos/chaquetas.json. */
export const MODELOS = modelos.chaquetas as Modelo[];
export const ANCHO_ESPACIO: number = modelos.anchoEspacio;
export const VIEWBOX_CHAQUETA = modelos.viewBox;
export const ESPACIOS = 8;

export function chaquetaVacia(
  modelo: ModeloChaqueta = "universitaria",
): Chaqueta {
  return { modelo, espacios: Array<null>(ESPACIOS).fill(null) };
}

/**
 * Los pines del mismo tipo son repetidos: mismo hábito e hito, o mismo
 * especial. No se puede llevar dos veces el mismo tipo.
 */
export function tipoDePin(p: Pin): string {
  if (p.especial) return `especial ${p.especial}`;
  if (p.habitoId && p.hito) return `habito ${p.habitoId} ${p.hito}`;
  return `pin ${p.id}`;
}

/** Los pines puestos, en su espacio. */
export function pinesPuestos(datos: Datos): (Pin | null)[] {
  const porId = new Map(datos.pines.map((p) => [p.id, p]));
  return datos.chaqueta.espacios.map((id) => (id && porId.get(id)) || null);
}

/**
 * Deja una chaqueta coherente con los pines: 8 espacios, y vacíos los que
 * apuntan a un pin que ya no existe o repiten un tipo.
 */
export function ordenarChaqueta(
  chaqueta: Chaqueta,
  pines: readonly Pin[],
): Chaqueta {
  const porId = new Map(pines.map((p) => [p.id, p]));
  const vistos = new Set<string>();
  return {
    modelo: chaqueta.modelo,
    espacios: Array.from({ length: ESPACIOS }, (_, i) => {
      const id = chaqueta.espacios[i];
      const pin = id ? porId.get(id) : undefined;
      if (!pin || vistos.has(tipoDePin(pin))) return null;
      vistos.add(tipoDePin(pin));
      return pin.id;
    }),
  };
}

export type EstadoPin = "libre" | "puesto" | "llena";

/** Si el pin se puede prender, ya hay uno igual puesto o no queda espacio. */
export function estadoEnChaqueta(datos: Datos, pin: Pin): EstadoPin {
  const puestos = pinesPuestos(datos);
  if (puestos.some((p) => p && tipoDePin(p) === tipoDePin(pin)))
    return "puesto";
  return puestos.includes(null) ? "libre" : "llena";
}

/**
 * Prende el pin en el primer espacio libre o, si ya hay uno de su tipo, lo
 * quita sin correr los demás. Con la chaqueta llena no cambia nada.
 */
export function alternarEnChaqueta(datos: Datos, pinId: string): Datos {
  const pin = datos.pines.find((p) => p.id === pinId);
  if (!pin) return datos;
  const puestos = pinesPuestos(datos);
  const estado = estadoEnChaqueta(datos, pin);
  if (estado === "llena") return datos;
  const lugar =
    estado === "puesto"
      ? puestos.findIndex((p) => p && tipoDePin(p) === tipoDePin(pin))
      : puestos.indexOf(null);
  return {
    ...datos,
    chaqueta: {
      ...datos.chaqueta,
      espacios: puestos.map((p, i) =>
        i === lugar ? (estado === "puesto" ? null : pin.id) : (p?.id ?? null),
      ),
    },
  };
}

/** Los pines conservan su espacio: solo cambia dónde queda en cada modelo. */
export function cambiarModelo(datos: Datos, modelo: ModeloChaqueta): Datos {
  if (modelo === datos.chaqueta.modelo) return datos;
  return { ...datos, chaqueta: { ...datos.chaqueta, modelo } };
}

/** El modelo de al lado; de la última vuelve a la primera y al revés. */
export function modeloVecino(
  modelo: ModeloChaqueta,
  paso: 1 | -1,
): ModeloChaqueta {
  const i = MODELOS.findIndex((m) => m.id === modelo);
  return MODELOS[(i + paso + MODELOS.length) % MODELOS.length].id;
}
