import { describe, expect, it } from "vitest";
import { aFecha, diaCorto, etiquetaFecha, fechaLarga, sumarDias, ultimosDias } from "./fechas";

describe("fechas", () => {
  it("usa la hora local y no UTC", () => {
    // 23:30 en Santiago ya es el día siguiente en UTC.
    const d = new Date(2026, 10, 28, 23, 30);
    expect(d.toISOString().slice(0, 10)).toBe("2026-11-29");
    expect(aFecha(d)).toBe("2026-11-28");
  });
  it("suma días cruzando mes, año y bisiesto", () => {
    expect(sumarDias("2026-12-31", 1)).toBe("2027-01-01");
    expect(sumarDias("2028-03-01", -1)).toBe("2028-02-29");
  });
  it("no salta ni repite días con el cambio de hora", () => {
    const dias = ultimosDias("2026-12-31", 365);
    expect(new Set(dias).size).toBe(365);
    expect(dias[0]).toBe("2026-01-01");
    expect(dias.at(-1)).toBe("2026-12-31");
  });
  it("escribe la etiqueta del saludo", () => {
    expect(etiquetaFecha("2026-11-28")).toBe("Sábado 28 · Noviembre");
    expect(fechaLarga("2026-11-28")).toBe("sábado 28 de noviembre");
    expect(diaCorto("2026-11-25")).toBe("mié");
  });
});
