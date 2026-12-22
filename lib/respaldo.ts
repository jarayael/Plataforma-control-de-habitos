import { chaquetaVacia, ESPACIOS, ordenarChaqueta } from "./chaqueta";
import { CATEGORIAS, ICONOS, NIVELES } from "./pines";
import { aFecha } from "./fechas";
import { chaquetaInicial, migrarMaterial } from "./migracion";
import { HITOS } from "./racha";
import type {
  Categoria,
  Chaqueta,
  Datos,
  Fecha,
  Habito,
  Hito,
  Icono,
  IconoHabito,
  Material,
  ModeloChaqueta,
  Pin,
  Prefs,
  Registro,
  Tono,
} from "./tipos";

const APP = "pinbox";
/** La 2 trae los materiales nuevos y la chaqueta; la 1 se migra al leerla. */
const VERSION = 2;
const VERSIONES_LEGIBLES: unknown[] = [1, VERSION];

export interface Respaldo {
  exportadoEn: Fecha;
  datos: Datos;
}

export type Lectura =
  | { ok: true; respaldo: Respaldo }
  | { ok: false; error: string };

export function crearRespaldo(datos: Datos, hoy: Fecha): string {
  return JSON.stringify(
    { app: APP, version: VERSION, exportadoEn: hoy, datos },
    null,
    2,
  );
}

export function nombreRespaldo(hoy: Fecha): string {
  return `pinbox-respaldo-${hoy}.json`;
}

/** Sin hábitos, pines ni notas; conserva preferencias y modelo de chaqueta. */
export function datosVacios({ prefs, chaqueta }: Datos): Datos {
  return {
    habitos: [],
    registros: [],
    pines: [],
    chaqueta: chaquetaVacia(chaqueta.modelo),
    notas: {},
    prefs,
  };
}

/*
 * Validación: cada lector devuelve el valor con solo los campos conocidos o
 * lanza, y leerRespaldo convierte cualquier fallo en un mensaje.
 */
class Invalido extends Error {}

function exigir(condicion: boolean): asserts condicion {
  if (!condicion) throw new Invalido();
}

function objeto(x: unknown): Record<string, unknown> {
  exigir(typeof x === "object" && x !== null && !Array.isArray(x));
  return x as Record<string, unknown>;
}

function lista<T>(x: unknown, leer: (item: unknown) => T): T[] {
  exigir(Array.isArray(x));
  return x.map(leer);
}

function texto(x: unknown): string {
  exigir(typeof x === "string");
  return x;
}

function textoNoVacio(x: unknown): string {
  const t = texto(x);
  exigir(t.trim() !== "");
  return t;
}

function booleano(x: unknown): boolean {
  exigir(typeof x === "boolean");
  return x;
}

function clave<K extends string>(x: unknown, opciones: Record<K, unknown>): K {
  exigir(typeof x === "string" && Object.hasOwn(opciones, x));
  return x as K;
}

function fecha(x: unknown): Fecha {
  const f = texto(x);
  exigir(/^\d{4}-\d{2}-\d{2}$/.test(f));
  const [anio, mes, dia] = f.split("-").map(Number);
  // Descarta fechas que no existen, como 2026-02-31.
  exigir(aFecha(new Date(anio, mes - 1, dia, 12)) === f);
  return f;
}

function opcional<T>(x: unknown, leer: (x: unknown) => T): T | undefined {
  return x === undefined ? undefined : leer(x);
}

function habito(x: unknown): Habito {
  const h = objeto(x);
  const icono = clave<Icono>(h.icono, ICONOS);
  exigir(icono !== "estrella" && icono !== "sol");
  return {
    id: textoNoVacio(h.id),
    nombre: textoNoVacio(h.nombre),
    categoria: clave<Categoria>(h.categoria, CATEGORIAS),
    icono: icono as IconoHabito,
    horario: opcional(h.horario, texto),
    dias: lista(h.dias, (d) => {
      exigir(Number.isInteger(d) && (d as number) >= 0 && (d as number) <= 6);
      return d as number;
    }),
    creadoEn: fecha(h.creadoEn),
  };
}

function registro(x: unknown): Registro {
  const r = objeto(x);
  return { habitoId: textoNoVacio(r.habitoId), fecha: fecha(r.fecha) };
}

function pin(x: unknown): Pin {
  const p = objeto(x);
  return {
    id: textoNoVacio(p.id),
    nombre: textoNoVacio(p.nombre),
    categoria: clave<Categoria>(p.categoria, CATEGORIAS),
    icono: clave<Icono>(p.icono, ICONOS),
    material: clave<Material>(migrarMaterial(p.material, p.hito), NIVELES),
    habitoId: opcional(p.habitoId, texto),
    hito: opcional(p.hito, (h) => {
      exigir(HITOS.includes(h as Hito));
      return h as Hito;
    }),
    especial: opcional(p.especial, texto),
    ganadoEn: fecha(p.ganadoEn),
  };
}

const MODELOS_VALIDOS: Record<ModeloChaqueta, true> = {
  universitaria: true,
  bomber: true,
  cortaviento: true,
};

function chaqueta(x: unknown): Chaqueta {
  const c = objeto(x);
  const espacios = lista(c.espacios, (id) =>
    id === null ? null : textoNoVacio(id),
  );
  exigir(espacios.length === ESPACIOS);
  return { modelo: clave<ModeloChaqueta>(c.modelo, MODELOS_VALIDOS), espacios };
}

const TONOS: Record<Tono, true> = {
  atardecer: true,
  durazno: true,
  lavanda: true,
};

function prefs(x: unknown): Prefs {
  const p = objeto(x);
  return {
    nombre: textoNoVacio(p.nombre),
    mostrarNubi: booleano(p.mostrarNubi),
    tono: clave<Tono>(p.tono, TONOS),
  };
}

function sinRepetir<T>(items: T[], claveDe: (item: T) => string): T[] {
  return [...new Map(items.map((i) => [claveDe(i), i])).values()];
}

function datos(x: unknown): Datos {
  const d = objeto(x);
  const habitos = lista(d.habitos, habito);
  const ids = new Set(habitos.map((h) => h.id));
  exigir(ids.size === habitos.length);
  const pines = sinRepetir(lista(d.pines, pin), (p) => p.id);
  return {
    habitos,
    // Un registro repetido o de un hábito inexistente alteraría los conteos.
    registros: sinRepetir(
      lista(d.registros, registro).filter((r) => ids.has(r.habitoId)),
      (r) => `${r.fecha} ${r.habitoId}`,
    ),
    pines,
    // Los respaldos de la versión 1 no traen chaqueta.
    chaqueta: ordenarChaqueta(
      d.chaqueta === undefined
        ? chaquetaInicial(d.pines as { id: string; enChaqueta?: unknown }[])
        : chaqueta(d.chaqueta),
      pines,
    ),
    notas: Object.fromEntries(
      Object.entries(objeto(d.notas)).map(([f, t]) => [fecha(f), texto(t)]),
    ),
    prefs: prefs(d.prefs),
  };
}

export function leerRespaldo(contenido: string): Lectura {
  let json: unknown;
  try {
    json = JSON.parse(contenido);
  } catch {
    return { ok: false, error: "El archivo no es un JSON válido." };
  }
  try {
    const r = objeto(json);
    if (r.app !== APP)
      return { ok: false, error: "El archivo no es un respaldo de pinbox." };
    if (!VERSIONES_LEGIBLES.includes(r.version))
      return {
        ok: false,
        error: "El respaldo es de una versión de pinbox que no se puede leer.",
      };
    return {
      ok: true,
      respaldo: { exportadoEn: fecha(r.exportadoEn), datos: datos(r.datos) },
    };
  } catch (e) {
    if (!(e instanceof Invalido)) throw e;
    return { ok: false, error: "El respaldo está incompleto o dañado." };
  }
}
