import { describe, expect, it } from "vitest";
import { heatmap, nivelDe } from "./heatmap";
import type { Habito } from "./tipos";

const hoy = "2026-11-28";
const habito = (id: string, creadoEn: string): Habito => ({
  id,
  nombre: id,
  categoria: "salud",
  icono: "agua",
  dias: [],
  creadoEn,
});

describe("nivelDe", () => {
  it.each([
    [0, 6, 0],
    [1, 6, 1],
    [2, 6, 1],
    [3, 6, 2],
    [4, 6, 2],
    [5, 6, 3],
    [6, 6, 3],
    [0, 0, 0],
  ])("%i de %i → %i", (hechos, total, nivel) => {
    expect(nivelDe(hechos, total)).toBe(nivel);
  });
});

describe("heatmap", () => {
  it("tiene 84 días y termina hoy", () => {
    const celdas = heatmap([], [], hoy);
    expect(celdas).toHaveLength(84);
    expect(celdas.at(-1)?.fecha).toBe(hoy);
  });
  it("un hábito nuevo no cambia los días anteriores", () => {
    const celdas = heatmap(
      [habito("a", "2026-11-01"), habito("b", hoy)],
      [
        { habitoId: "a", fecha: "2026-11-27" },
        { habitoId: "a", fecha: hoy },
      ],
      hoy,
    );
    expect(celdas.at(-2)).toMatchObject({ hechos: 1, total: 1, nivel: 3 });
    expect(celdas.at(-1)).toMatchObject({ hechos: 1, total: 2, nivel: 2 });
  });
  it("cuenta un hábito marcado en un día anterior a su creación", () => {
    const celdas = heatmap(
      [habito("a", "2026-11-01"), habito("b", hoy)],
      [{ habitoId: "b", fecha: "2026-11-27" }],
      hoy,
    );
    expect(celdas.at(-2)).toMatchObject({ hechos: 1, total: 2 });
  });
});
