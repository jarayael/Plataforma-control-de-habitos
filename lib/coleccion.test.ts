import { describe, expect, it } from "vitest";
import { alternarEnChaqueta } from "./chaqueta";
import { coleccion, masCercanos, textoCercanos } from "./coleccion";
import { agregarHabito, eliminarHabito } from "./datos";
import { datosDeEjemplo } from "./ejemplo";
import { sumarDias } from "./fechas";
import { datosVacios } from "./respaldo";
import type { Datos, Pin } from "./tipos";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);
const con = (...pines: Pin[]): Datos => ({
  ...ejemplo,
  pines: [...ejemplo.pines, ...pines],
});

describe("coleccion", () => {
  it("el ejemplo tiene 10 de 26 pines, 6 puestos", () => {
    const c = coleccion(ejemplo, hoy);
    expect([c.ganados, c.total]).toEqual([10, 26]);
    const casillas = [...c.filas.flatMap((f) => f.casillas), ...c.especiales];
    expect(casillas.filter((x) => x.estado === "puesto")).toHaveLength(6);
    expect(c.filas.map((f) => f.racha)).toEqual([10, 22, 2, 0, 13, 5]);
  });

  it("un repetido usa el más reciente, suma las veces y cuenta como 1", () => {
    const viejo = ejemplo.pines.find((p) => p.habitoId === "agua" && p.hito === 7)!;
    const antiguo = { ...viejo, id: "antiguo", ganadoEn: "2026-01-01" };
    const c = coleccion(con(antiguo), hoy);
    const casilla = c.filas[0].casillas[1];
    expect(casilla).toMatchObject({ veces: 2, estado: "puesto" });
    expect(casilla.pin!.id).toBe(viejo.id);
    expect([c.ganados, c.total]).toEqual([10, 26]);
  });

  it("si el puesto es uno anterior del mismo tipo, el nuevo cuenta como puesto", () => {
    const viejo = ejemplo.pines.find((p) => p.especial === "dia-perfecto")!;
    const c = coleccion(con({ ...viejo, id: "hoy", ganadoEn: hoy }), hoy);
    expect(c.especiales[0]).toMatchObject({ veces: 2, estado: "puesto" });
    expect(c.especiales[0].pin!.id).toBe("hoy");
  });

  it("un hábito eliminado va al final solo con sus pines ganados", () => {
    const c = coleccion(eliminarHabito(ejemplo, "leer"), hoy);
    expect(c.filas.at(-1)).toMatchObject({
      id: "leer",
      nombre: "Leer 20 minutos",
      racha: null,
    });
    expect(c.filas.at(-1)!.casillas.map((x) => x.hito)).toEqual([3, 7, 14]);
    expect([c.ganados, c.total]).toEqual([10, 25]);
  });

  it("un hábito eliminado sin pines desaparece", () => {
    expect(coleccion(eliminarHabito(ejemplo, "meditar"), hoy).filas).toHaveLength(5);
  });

  it("de cero: solo Día perfecto, por ganar", () => {
    const c = coleccion(datosVacios(ejemplo), hoy);
    expect(c.filas).toEqual([]);
    expect(c.especiales.map((x) => [x.nombre, x.pin])).toEqual([["Día perfecto", null]]);
    expect([c.ganados, c.total]).toEqual([0, 1]);
  });

  it("con la chaqueta llena, los demás quedan marcados", () => {
    let datos = ejemplo;
    for (const id of ejemplo.pines.map((p) => p.id))
      if (!datos.chaqueta.espacios.includes(id)) datos = alternarEnChaqueta(datos, id);
    const estados = coleccion(datos, hoy).filas.flatMap((f) =>
      f.casillas.flatMap((x) => x.estado ?? []),
    );
    expect(estados.filter((e) => e === "llena")).toHaveLength(2);
  });
});

describe("masCercanos", () => {
  it("el ejemplo está a un día de dos pines", () => {
    const cercanos = masCercanos(ejemplo, hoy);
    expect(cercanos.map((c) => [c.id, c.racha, c.hito])).toEqual([
      ["caminar", 2, 3],
      ["codigo", 13, 14],
    ]);
    expect(textoCercanos(cercanos).titulo).toBe("A un día de ganar");
    expect(textoCercanos(cercanos).texto).toBe("Te falta un solo día para estos dos.");
    expect(textoCercanos(cercanos.slice(1)).texto).toBe("Te falta un solo día para este.");
  });
  it("ordena por días que faltan y omite sin racha o con 30 días", () => {
    const datos = {
      ...ejemplo,
      registros: [
        ...ejemplo.registros.filter((r) => ["dormir", "agua"].includes(r.habitoId)),
        ...Array.from({ length: 30 }, (_, i) => ({
          habitoId: "leer",
          fecha: sumarDias(hoy, -i),
        })),
      ],
    };
    const cercanos = masCercanos(datos, hoy);
    expect(cercanos.map((c) => c.id)).toEqual(["dormir", "agua"]);
    expect(textoCercanos(cercanos)).toEqual({
      titulo: "Tus próximos pines",
      texto: "Los que tienes más cerca.",
    });
  });
  it("sin rachas invita a empezar", () => {
    const datos = agregarHabito(
      datosVacios(ejemplo),
      { nombre: "x", categoria: "salud" },
      "x",
      hoy,
    );
    expect(masCercanos(datos, hoy)).toEqual([]);
    expect(textoCercanos([]).texto).toMatch(/^Empieza una racha/);
  });
});
