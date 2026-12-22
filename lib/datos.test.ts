import { describe, expect, it } from "vitest";
import {
  abrirCajita,
  agregarHabito,
  alternarHabito,
  eliminarHabito,
  guardarNota,
  hechosEn,
  pinesRecientes,
} from "./datos";
import { datosDeEjemplo } from "./ejemplo";
import { sumarDias } from "./fechas";
import { heatmap } from "./heatmap";
import { calcularRacha, fechasDe } from "./racha";
import type { Datos } from "./tipos";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);

function completarDia(datos: Datos): Datos {
  return datos.habitos.reduce(
    (d, h) =>
      hechosEn(d.registros, hoy).has(h.id)
        ? d
        : alternarHabito(d, h.id, hoy, hoy).datos,
    datos,
  );
}

describe("datosDeEjemplo", () => {
  it("tiene las rachas pedidas hasta ayer y 3 de 6 hechos hoy", () => {
    const rachas = ejemplo.habitos.map((h) => {
      const fechas = fechasDe(ejemplo.registros, h.id);
      fechas.delete(hoy);
      return calcularRacha(fechas, hoy);
    });
    expect(rachas).toEqual([9, 21, 2, 0, 12, 5]);
    expect([...hechosEn(ejemplo.registros, hoy)]).toEqual([
      "agua",
      "leer",
      "codigo",
    ]);
  });
  it("trae los 10 pines de esas rachas, ganados el día que tocaba", () => {
    expect(ejemplo.pines).toHaveLength(10);
    for (const { habitoId, hito, ganadoEn } of ejemplo.pines) {
      if (!hito) continue;
      expect(
        calcularRacha(fechasDe(ejemplo.registros, habitoId!), ganadoEn),
      ).toBe(hito);
    }
  });
  it("el pin Día perfecto corresponde a un día completo", () => {
    const pin = ejemplo.pines.find((p) => p.especial === "dia-perfecto");
    expect(hechosEn(ejemplo.registros, pin!.ganadoEn).size).toBe(6);
  });
  it("no repite registros y llena el heatmap", () => {
    const claves = ejemplo.registros.map((r) => r.habitoId + r.fecha);
    expect(new Set(claves).size).toBe(claves.length);
    const celdas = heatmap(ejemplo.habitos, ejemplo.registros, hoy);
    expect(new Set(celdas.map((c) => c.nivel)).size).toBe(4);
  });
});

describe("alternarHabito", () => {
  it("entrega el pin al llegar al hito y lo retira al desmarcar", () => {
    const marcado = alternarHabito(ejemplo, "caminar", hoy, hoy);
    expect(marcado.pinesGanados).toMatchObject([
      { hito: 3, material: "cobre" },
    ]);
    expect(marcado.datos.pines).toHaveLength(11);

    const desmarcado = alternarHabito(marcado.datos, "caminar", hoy, hoy);
    expect(desmarcado.datos.pines).toEqual(ejemplo.pines);
    expect(desmarcado.datos.registros).toEqual(ejemplo.registros);

    const otraVez = alternarHabito(desmarcado.datos, "caminar", hoy, hoy);
    expect(otraVez.datos.pines).toHaveLength(11);
  });
  it("no entrega pin entre hitos", () => {
    expect(alternarHabito(ejemplo, "dormir", hoy, hoy).pinesGanados).toEqual([]);
  });
  it("desmarcar conserva los pines de días anteriores", () => {
    const { datos } = alternarHabito(ejemplo, "agua", hoy, hoy);
    expect(datos.pines).toEqual(ejemplo.pines);
  });
  it.each([
    [3, "cobre"],
    [7, "plata"],
    [14, "oro"],
    [30, "diamante"],
  ])("a los %i días el pin es de %s", (dias, material) => {
    const registros = Array.from({ length: dias - 1 }, (_, i) => ({
      habitoId: "agua",
      fecha: sumarDias(hoy, -i - 1),
    }));
    const r = alternarHabito({ ...ejemplo, registros, pines: [] }, "agua", hoy, hoy);
    expect(r.pinesGanados.at(-1)).toMatchObject({ hito: dias, material });
    expect(r.pinesGanados).toHaveLength(1);
  });
});

describe("corregir días anteriores", () => {
  const dia = (atras: number) => sumarDias(hoy, -atras);
  /** Solo "agua", con registros en los días indicados y sin pines. */
  const con = (...atras: number[]): Datos => ({
    ...ejemplo,
    registros: atras.map((n) => ({ habitoId: "agua", fecha: dia(n) })),
    pines: [],
  });
  const hitos = (d: Datos) => d.pines.map((p) => p.hito);
  const racha = (d: Datos) => calcularRacha(fechasDe(d.registros, "agua"), hoy);

  it("rechaza fechas futuras y de hace más de 7 días", () => {
    const datos = con(1);
    expect(alternarHabito(datos, "agua", dia(-1), hoy).datos).toBe(datos);
    expect(alternarHabito(datos, "agua", dia(7), hoy).datos).toBe(datos);
    expect(alternarHabito(datos, "agua", dia(6), hoy).datos).not.toBe(datos);
  });
  it("une dos tramos y entrega todos los hitos que faltaban", () => {
    const datos = con(0, 1, 3, 4, 5, 6, 7);
    const r = alternarHabito(datos, "agua", dia(2), hoy);
    expect(racha(r.datos)).toBe(8);
    expect(r.pinesGanados.map((p) => p.hito)).toEqual([3, 7]);
    expect(r.pinesGanados.every((p) => p.ganadoEn === hoy)).toBe(true);
  });
  it("no repite un hito ya premiado en la misma racha", () => {
    const base = con(0, 1, 3, 4, 5, 6, 7);
    const previo = {
      ...ejemplo.pines[0],
      habitoId: "agua",
      hito: 3 as const,
      ganadoEn: dia(5),
    };
    const r = alternarHabito({ ...base, pines: [previo] }, "agua", dia(2), hoy);
    expect(r.pinesGanados.map((p) => p.hito)).toEqual([7]);
  });
  it("vuelve a premiar un hito ganado en una racha anterior", () => {
    const previo = {
      ...ejemplo.pines[0],
      habitoId: "agua",
      hito: 3 as const,
      ganadoEn: dia(10),
    };
    const r = alternarHabito(
      { ...con(1, 3), pines: [previo] },
      "agua",
      dia(2),
      hoy,
    );
    expect(r.pinesGanados.map((p) => p.hito)).toEqual([3]);
  });
  it("no entrega pin si el día corregido no toca la racha actual", () => {
    const r = alternarHabito(con(0, 4, 6), "agua", dia(5), hoy);
    expect(racha(r.datos)).toBe(1);
    expect(r.pinesGanados).toEqual([]);
  });
  it("desmarcar y volver a marcar deja los mismos pines", () => {
    const uno = alternarHabito(con(1, 2, 4, 5, 6, 7), "agua", dia(3), hoy).datos;
    expect(hitos(uno)).toEqual([3, 7]);
    const dos = alternarHabito(uno, "agua", dia(5), hoy).datos;
    expect(racha(dos)).toBe(4);
    expect(hitos(dos)).toEqual([3]);
    const tres = alternarHabito(dos, "agua", dia(5), hoy).datos;
    expect(hitos(tres)).toEqual([3, 7]);
  });
});

describe("abrirCajita", () => {
  it("no se abre si faltan hábitos o no hay ninguno", () => {
    expect(abrirCajita(ejemplo, hoy).pinesGanados).toEqual([]);
    const vacio = { ...ejemplo, habitos: [], registros: [] };
    expect(abrirCajita(vacio, hoy).pinesGanados).toEqual([]);
  });
  it("entrega un solo Día perfecto por día, aunque se desmarque y complete", () => {
    const primera = abrirCajita(completarDia(ejemplo), hoy);
    expect(primera.pinesGanados[0].nombre).toBe("Día perfecto");
    expect(pinesRecientes(primera.datos.pines)[0]).toEqual(primera.pinesGanados[0]);

    const desmarcado = alternarHabito(primera.datos, "agua", hoy, hoy).datos;
    expect(abrirCajita(completarDia(desmarcado), hoy).pinesGanados).toEqual([]);
  });
});

describe("hábitos, notas y pines recientes", () => {
  it("agrega un hábito e ignora nombres vacíos", () => {
    const nuevo = { nombre: "  Correr ", categoria: "movimiento" } as const;
    expect(agregarHabito(ejemplo, nuevo, "x", hoy).habitos.at(-1)).toEqual({
      id: "x",
      nombre: "Correr",
      categoria: "movimiento",
      icono: "caminar",
      horario: undefined,
      dias: [],
      creadoEn: hoy,
    });
    expect(agregarHabito(ejemplo, { ...nuevo, nombre: " " }, "x", hoy)).toBe(
      ejemplo,
    );
  });
  it("eliminar borra los registros y conserva los pines", () => {
    const datos = eliminarHabito(ejemplo, "leer");
    expect(datos.habitos).toHaveLength(5);
    expect(fechasDe(datos.registros, "leer").size).toBe(0);
    expect(datos.pines).toEqual(ejemplo.pines);
  });
  it("guarda una nota por fecha", () => {
    const datos = guardarNota(ejemplo, "2026-11-29", "hola");
    expect(datos.notas["2026-11-29"]).toBe("hola");
    expect(datos.notas[hoy]).toBe(ejemplo.notas[hoy]);
  });
  it("muestra los 5 pines más nuevos primero", () => {
    expect(pinesRecientes(ejemplo.pines).map((p) => p.nombre)).toEqual([
      "Dormir antes de las 00:00",
      "Beber 2 L de agua",
      "Programar 1 hora",
      "Beber 2 L de agua",
      "Leer 20 minutos",
    ]);
  });
});
