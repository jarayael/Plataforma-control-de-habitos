import { expect, it } from "vitest";
import { CORTES, NIVELES } from "./pines";
import { HITOS, MATERIAL_POR_HITO } from "./racha";

it("cada nivel conserva el marco del anterior y suma una estrella", () => {
  const niveles = HITOS.map((h) => NIVELES[MATERIAL_POR_HITO[h]]);
  niveles.forEach((n, i) => {
    expect(n.hito).toBe(HITOS[i]);
    expect(n.nivel).toBe(i + 1);
    expect(n.estrellas).toHaveLength(i + 1);
    expect(n.franjas).toHaveLength(CORTES.length - 1);
    const anterior = niveles[i - 1];
    for (const pieza of ["bordeBlanco", "rayos", "corona"] as const)
      if (anterior?.[pieza]) expect(n[pieza]).toBe(true);
  });
});
