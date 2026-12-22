import { describe, expect, it } from "vitest";
import { cargar, guardar } from "./almacen";
import { cambiarModelo, chaquetaVacia } from "./chaqueta";
import { agregarHabito, alternarHabito } from "./datos";
import { datosDeEjemplo } from "./ejemplo";
import {
  crearRespaldo,
  datosVacios,
  leerRespaldo,
  nombreRespaldo,
} from "./respaldo";
import type { Datos } from "./tipos";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);

/** Respaldo del ejemplo con cambios aplicados a los datos. */
function con(cambios: Record<string, unknown>): string {
  return JSON.stringify({
    app: "pinbox",
    version: 1,
    exportadoEn: hoy,
    datos: { ...ejemplo, ...cambios },
  });
}

function datosDe(contenido: string): Datos {
  const lectura = leerRespaldo(contenido);
  if (!lectura.ok) throw new Error(lectura.error);
  return lectura.respaldo.datos;
}

describe("respaldo", () => {
  it("exportar e importar devuelve los mismos datos", () => {
    const nuevo = { nombre: "Correr", categoria: "movimiento" } as const;
    const datos = alternarHabito(
      agregarHabito(ejemplo, nuevo, "x", hoy),
      "caminar",
      hoy,
      hoy,
    ).datos;
    expect(leerRespaldo(crearRespaldo(datos, hoy))).toEqual({
      ok: true,
      respaldo: { exportadoEn: hoy, datos },
    });
  });
  it("también respalda una cuenta vacía", () => {
    const vacio = datosVacios(ejemplo);
    expect(datosDe(crearRespaldo(vacio, hoy))).toEqual(vacio);
  });
  it("pone la fecha en el nombre del archivo", () => {
    expect(nombreRespaldo(hoy)).toBe("pinbox-respaldo-2026-11-28.json");
  });

  it.each([
    ["texto suelto", "hola", /JSON válido/],
    ["JSON de otra cosa", '{"a":1}', /no es un respaldo/],
    ["null", "null", /dañado/],
    ["una lista", "[]", /dañado/],
    [
      "otra versión",
      '{"app":"pinbox","version":3,"exportadoEn":"2026-11-28"}',
      /versión/,
    ],
    ["sin datos", '{"app":"pinbox","version":1,"exportadoEn":"2026-11-28"}', /dañado/],
  ])("rechaza %s", (_, contenido, error) => {
    const lectura = leerRespaldo(contenido);
    expect(lectura.ok).toBe(false);
    if (!lectura.ok) expect(lectura.error).toMatch(error);
  });

  const [h] = ejemplo.habitos;
  const [p] = ejemplo.pines;
  it.each<[string, Record<string, unknown>]>([
    ["hábitos que no son lista", { habitos: {} }],
    ["categoría desconocida", { habitos: [{ ...h, categoria: "toString" }] }],
    ["ícono desconocido", { habitos: [{ ...h, icono: "gato" }] }],
    ["nombre vacío", { habitos: [{ ...h, nombre: " " }] }],
    ["día fuera de rango", { habitos: [{ ...h, dias: [7] }] }],
    ["ids repetidos", { habitos: [h, h] }],
    ["fecha inexistente", { registros: [{ habitoId: h.id, fecha: "2026-02-31" }] }],
    ["material desconocido", { pines: [{ ...p, hito: undefined, material: "barro" }] }],
    ["hito desconocido", { pines: [{ ...p, hito: 5 }] }],
    ["chaqueta desconocida", { chaqueta: { ...ejemplo.chaqueta, modelo: "poncho" } }],
    ["espacios de más", { chaqueta: { ...ejemplo.chaqueta, espacios: Array(9).fill(null) } }],
    ["nota que no es texto", { notas: { [hoy]: 1 } }],
    ["nota sin fecha", { notas: { ayer: "x" } }],
    ["preferencias incompletas", { prefs: {} }],
  ])("rechaza datos con %s", (_, cambios) => {
    expect(leerRespaldo(con(cambios)).ok).toBe(false);
  });

  it("vacía el espacio de un pin que no viene en el respaldo", () => {
    const datos = datosDe(con({ pines: ejemplo.pines.slice(0, 2) }));
    expect(datos.chaqueta.espacios.filter(Boolean)).toHaveLength(2);
  });

  it("descarta registros repetidos o sin hábito, y campos ajenos", () => {
    const r = { habitoId: h.id, fecha: hoy };
    const datos = datosDe(
      con({
        registros: [r, r, { ...r, habitoId: "nadie" }],
        habitos: [{ ...h, extra: 1 }],
      }),
    );
    expect(datos.registros).toEqual([r]);
    expect(datos.habitos).toEqual([h]);
  });
});

describe("empezar de cero", () => {
  it("borra todo menos las preferencias y el modelo de chaqueta, y no recarga el ejemplo", () => {
    const m = new Map<string, string>();
    const almacen = {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
    };
    const vacio = datosVacios(ejemplo);
    expect(vacio.prefs).toEqual(ejemplo.prefs);
    const bomber = cambiarModelo(ejemplo, "bomber");
    expect(datosVacios(bomber).chaqueta).toEqual(chaquetaVacia("bomber"));
    guardar(almacen, vacio);
    expect(cargar(almacen, hoy)).toEqual(vacio);
  });
});
