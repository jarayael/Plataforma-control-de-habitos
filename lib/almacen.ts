import { datosDeEjemplo } from "./ejemplo";
import { migrar } from "./migracion";
import type { Datos, Fecha } from "./tipos";

export const CLAVE = "pinbox:v1";
export const CLAVE_RESPALDO = "pinbox:v1:respaldo";

type Almacen = Pick<Storage, "getItem" | "setItem">;

function esObjeto(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

/** Datos al día, o null si el texto no tiene la forma esperada. */
export function interpretar(texto: string): Datos | null {
  try {
    const x: unknown = JSON.parse(texto);
    const valido =
      esObjeto(x) &&
      Array.isArray(x.habitos) &&
      Array.isArray(x.registros) &&
      Array.isArray(x.pines) &&
      esObjeto(x.notas) &&
      esObjeto(x.prefs);
    return valido ? migrar(x as unknown as Datos) : null;
  } catch {
    return null;
  }
}

/** false si el navegador no deja guardar (modo privado, cuota llena). */
export function guardar(almacen: Almacen, datos: Datos): boolean {
  try {
    almacen.setItem(CLAVE, JSON.stringify(datos));
    return true;
  } catch {
    return false;
  }
}

/** Carga lo guardado; la primera vez, crea y guarda los datos de ejemplo. */
export function cargar(almacen: Almacen, hoy: Fecha): Datos {
  try {
    const texto = almacen.getItem(CLAVE);
    if (texto !== null) {
      const datos = interpretar(texto);
      if (datos) return datos;
      // Dato ilegible: se respalda antes de empezar de nuevo.
      almacen.setItem(CLAVE_RESPALDO, texto);
    }
  } catch {
    return datosDeEjemplo(hoy);
  }
  const ejemplo = datosDeEjemplo(hoy);
  guardar(almacen, ejemplo);
  return ejemplo;
}
