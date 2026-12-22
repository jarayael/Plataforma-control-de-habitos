import { describe, expect, it } from "vitest";
import { calcularRacha, proximoHito, semana } from "./racha";

const hoy = "2026-03-02";

describe("calcularRacha", () => {
  it("es 0 sin registros", () => {
    expect(calcularRacha(new Set(), hoy)).toBe(0);
  });
  it("cuenta hasta ayer si hoy está pendiente", () => {
    expect(calcularRacha(new Set(["2026-03-01", "2026-02-28"]), hoy)).toBe(2);
  });
  it("suma hoy si está hecho", () => {
    expect(calcularRacha(new Set([hoy, "2026-03-01"]), hoy)).toBe(2);
    expect(calcularRacha(new Set([hoy]), hoy)).toBe(1);
  });
  it("se corta con un día sin cumplir", () => {
    expect(calcularRacha(new Set([hoy, "2026-02-28"]), hoy)).toBe(1);
  });
});

describe("proximoHito", () => {
  it.each([
    [0, 3],
    [2, 3],
    [3, 7],
    [13, 14],
    [14, 30],
    [29, 30],
    [30, null],
  ])("racha %i → %s", (racha, hito) => {
    expect(proximoHito(racha)).toBe(hito);
  });
});

describe("semana", () => {
  it("son 7 días y el último es hoy", () => {
    expect(semana(new Set([hoy, "2026-02-24", "2026-02-23"]), hoy).map((d) => d.hecho)).toEqual([
      true, false, false, false, false, false, true,
    ]);
  });
});
