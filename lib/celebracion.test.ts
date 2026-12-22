import { expect, it } from "vitest";
import { celebracionDe } from "./celebracion";
import { abrirCajita, alternarHabito } from "./datos";
import efectos from "./efectos.json";
import { datosDeEjemplo } from "./ejemplo";
import { MATERIAL_POR_HITO } from "./racha";
import type { Hito } from "./tipos";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);

it.each<[Hito, string, string]>([
  [3, "Nivel 1 · cobre", "Siguiente: plata, a los 7 días"],
  [7, "Nivel 2 · plata", "Siguiente: oro, a los 14 días"],
  [14, "Nivel 3 · oro", "Siguiente: diamante, a los 30 días"],
  [30, "Nivel 4 · diamante", "Nivel máximo"],
])("a los %i días: %s", (hito, etiqueta, pie) => {
  const material = MATERIAL_POR_HITO[hito];
  const c = celebracionDe({ ...ejemplo.pines[2], hito, material });
  expect(c).toMatchObject({ etiqueta, pie, efectos: material });
});

it("Día perfecto usa los efectos del oro, sin nivel ni pie", () => {
  let datos = ejemplo;
  for (const id of ["caminar", "meditar", "dormir"])
    datos = alternarHabito(datos, id, hoy, hoy).datos;
  expect(celebracionDe(abrirCajita(datos, hoy).pinesGanados[0])).toEqual({
    etiqueta: "Pin especial",
    frase: "Completaste todos tus hábitos de hoy.",
    pie: null,
    efectos: "oro",
  });
});

it("trae las piezas de cada nivel", () => {
  expect(efectos.cobre).toHaveLength(10);
  expect(efectos.plata).toHaveLength(18);
  expect(efectos.oro).toHaveLength(28);
  expect(efectos.lluvia).toHaveLength(54);
});
