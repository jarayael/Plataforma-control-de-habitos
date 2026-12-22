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
        : alternarHabito(d, h.id, hoy).datos,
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
    const marcado = alternarHabito(ejemplo, "caminar", hoy);
    expect(marcado.pinGanado).toMatchObject({ hito: 3, material: "carton" });
    expect(marcado.datos.pines).toHaveLength(6);

    const desmarcado = alternarHabito(marcado.datos, "caminar", hoy);
    expect(desmarcado.datos.pines).toEqual(ejemplo.pines);
    expect(desmarcado.datos.registros).toEqual(ejemplo.registros);

    const otraVez = alternarHabito(desmarcado.datos, "caminar", hoy);
    expect(otraVez.datos.pines).toHaveLength(6);
  });
  it("no entrega pin entre hitos", () => {
    expect(alternarHabito(ejemplo, "dormir", hoy).pinGanado).toBeNull();
  });
  it("desmarcar conserva los pines de días anteriores", () => {
    const { datos } = alternarHabito(ejemplo, "agua", hoy);
    expect(datos.pines).toEqual(ejemplo.pines);
  });
  it.each([
    [3, "carton"],
    [7, "metal"],
    [14, "esmalte"],
    [30, "oro"],
  ])("a los %i días el pin es de %s", (dias, material) => {
    const registros = Array.from({ length: dias - 1 }, (_, i) => ({
      habitoId: "agua",
      fecha: sumarDias(hoy, -i - 1),
    }));
    const r = alternarHabito({ ...ejemplo, registros }, "agua", hoy);
    expect(r.pinGanado).toMatchObject({ hito: dias, material });
  });
});

describe("abrirCajita", () => {
  it("no se abre si faltan hábitos o no hay ninguno", () => {
    expect(abrirCajita(ejemplo, hoy).pinGanado).toBeNull();
    const vacio = { ...ejemplo, habitos: [], registros: [] };
    expect(abrirCajita(vacio, hoy).pinGanado).toBeNull();
  });
  it("entrega un solo Día perfecto por día, aunque se desmarque y complete", () => {
    const primera = abrirCajita(completarDia(ejemplo), hoy);
    expect(primera.pinGanado?.nombre).toBe("Día perfecto");
    expect(pinesRecientes(primera.datos.pines)[0]).toEqual(primera.pinGanado);

    const desmarcado = alternarHabito(primera.datos, "agua", hoy).datos;
    expect(abrirCajita(completarDia(desmarcado), hoy).pinGanado).toBeNull();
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
      "Hidratado",
      "Dev",
      "Lector",
      "Día perfecto",
      "Madrugador",
    ]);
  });
});
