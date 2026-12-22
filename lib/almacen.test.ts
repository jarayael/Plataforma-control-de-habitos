import { describe, expect, it } from "vitest";
import { cargar, CLAVE, CLAVE_RESPALDO, guardar } from "./almacen";
import { guardarNota } from "./datos";
import { datosDeEjemplo } from "./ejemplo";

const hoy = "2026-11-28";

function memoria(inicial: Record<string, string> = {}) {
  const m = new Map(Object.entries(inicial));
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
  };
}

describe("almacen", () => {
  it("la primera vez guarda los datos de ejemplo", () => {
    const a = memoria();
    expect(cargar(a, hoy)).toEqual(datosDeEjemplo(hoy));
    expect(a.getItem(CLAVE)).not.toBeNull();
  });
  it("después devuelve lo guardado", () => {
    const a = memoria();
    guardar(a, guardarNota(cargar(a, hoy), hoy, "mi nota"));
    expect(cargar(a, "2026-11-29").notas[hoy]).toBe("mi nota");
  });
  it("respalda lo ilegible antes de reemplazarlo", () => {
    const a = memoria({ [CLAVE]: "{roto" });
    expect(cargar(a, hoy).habitos).toHaveLength(6);
    expect(a.getItem(CLAVE_RESPALDO)).toBe("{roto");
  });
  it("funciona aunque el navegador bloquee el almacenamiento", () => {
    const falla = () => {
      throw new Error("bloqueado");
    };
    const a = { getItem: falla, setItem: falla };
    expect(cargar(a, hoy).habitos).toHaveLength(6);
    expect(guardar(a, datosDeEjemplo(hoy))).toBe(false);
  });
});
