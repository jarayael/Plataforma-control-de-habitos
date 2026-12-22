import { describe, expect, it } from "vitest";
import { interpretar } from "./almacen";
import { datosDeEjemplo } from "./ejemplo";
import { migrar, migrarMaterial } from "./migracion";
import { leerRespaldo } from "./respaldo";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);

/** Los datos de ejemplo tal como los guardaba la primera versión. */
const ANTIGUO: Record<number, string> = {
  3: "carton",
  7: "metal",
  14: "esmalte",
  30: "oro",
};
const base = ejemplo.pines.find((p) => p.hito === 14)!;
const viejos = {
  ...ejemplo,
  chaqueta: undefined,
  pines: [
    ...ejemplo.pines,
    { ...base, id: "leer-30", hito: 30 as const },
  ].map((p) => ({
    ...p,
    material: p.hito ? ANTIGUO[p.hito] : p.especial === "madrugador" ? "metal" : "oro",
    enChaqueta: p.hito === 3,
  })),
};

describe("migrarMaterial", () => {
  it.each([
    ["carton", 3, "cobre"],
    ["metal", 7, "plata"],
    ["esmalte", 14, "oro"],
    ["oro", 30, "diamante"],
    ["oro", 14, "oro"],
    ["carton", undefined, "cobre"],
    ["metal", undefined, "plata"],
    ["esmalte", undefined, "oro"],
    ["oro", undefined, "oro"],
    ["diamante", undefined, "diamante"],
  ])("%s con hito %s → %s, también al repetir", (antes, hito, despues) => {
    const una = migrarMaterial(antes, hito);
    expect(una).toBe(despues);
    expect(migrarMaterial(una, hito)).toBe(despues);
  });
});

describe("migrar", () => {
  const texto = JSON.stringify(viejos);

  it("al leer pinbox:v1, cada pin queda con el material de su hito", () => {
    const pines = interpretar(texto)!.pines;
    expect(pines.map((p) => [p.hito ?? p.especial, p.material])).toEqual(
      expect.arrayContaining([
        [3, "cobre"],
        [7, "plata"],
        [14, "oro"],
        [30, "diamante"],
        ["dia-perfecto", "oro"],
        ["madrugador", "plata"],
      ]),
    );
  });
  it("crea la universitaria con los pines que iban puestos", () => {
    const { chaqueta, pines } = interpretar(texto)!;
    const cobres = pines.filter((p) => p.hito === 3).map((p) => p.id);
    expect(chaqueta).toEqual({
      modelo: "universitaria",
      espacios: [...cobres, null, null, null, null],
    });
    expect(pines.some((p) => "enChaqueta" in p)).toBe(false);
  });
  it("con más de 8 puestos, usa los primeros", () => {
    const todos = viejos.pines.map((p) => ({ ...p, enChaqueta: true }));
    const datos = interpretar(JSON.stringify({ ...viejos, pines: todos }))!;
    expect(datos.chaqueta.espacios).toEqual(todos.slice(0, 8).map((p) => p.id));
  });
  it("migrar dos veces da lo mismo", () => {
    const una = interpretar(texto)!;
    expect(migrar(una)).toEqual(una);
    expect(interpretar(JSON.stringify(una))).toEqual(una);
  });
  it("un respaldo de la versión 1 se importa migrado", () => {
    const lectura = leerRespaldo(
      JSON.stringify({ app: "pinbox", version: 1, exportadoEn: hoy, datos: viejos }),
    );
    if (!lectura.ok) throw new Error(lectura.error);
    expect(lectura.respaldo.datos.pines.map((p) => p.material)).toEqual(
      interpretar(texto)!.pines.map((p) => p.material),
    );
    expect(lectura.respaldo.datos).toEqual(interpretar(texto));
  });
});
