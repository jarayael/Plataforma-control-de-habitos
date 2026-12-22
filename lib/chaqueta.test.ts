import { describe, expect, it } from "vitest";
import {
  alternarEnChaqueta,
  cambiarModelo,
  chaquetaVacia,
  ESPACIOS,
  estadoEnChaqueta,
  MODELOS,
  modeloVecino,
  pinesPuestos,
} from "./chaqueta";
import { alternarHabito, eliminarHabito } from "./datos";
import { datosDeEjemplo } from "./ejemplo";
import { sumarDias } from "./fechas";
import type { Datos, Pin } from "./tipos";

const hoy = "2026-11-28";
const ejemplo = datosDeEjemplo(hoy);
const pinDe = (datos: Datos, habitoId: string, hito: number): Pin =>
  datos.pines.find((p) => p.habitoId === habitoId && p.hito === hito)!;
const espacios = (d: Datos) => d.chaqueta.espacios;

it("los 3 modelos tienen 8 espacios", () => {
  expect(MODELOS.map((m) => m.id)).toEqual([
    "universitaria",
    "bomber",
    "cortaviento",
  ]);
  for (const m of MODELOS) expect(m.espacios).toHaveLength(ESPACIOS);
});

it("el ejemplo trae los 6 pines en su orden", () => {
  expect(
    pinesPuestos(ejemplo).map((p) => p && `${p.habitoId ?? p.especial} ${p.hito ?? ""}`.trim()),
  ).toEqual([
    "leer 14",
    "agua 7",
    "dormir 3",
    "dia-perfecto",
    null,
    "codigo 7",
    "madrugador",
    null,
  ]);
});

describe("prender y quitar", () => {
  it("prende en el primer espacio libre", () => {
    const pin = pinDe(ejemplo, "agua", 3);
    expect(espacios(alternarEnChaqueta(ejemplo, pin.id))[4]).toBe(pin.id);
  });
  it("quita sin correr los demás y vuelve a llenar ese espacio", () => {
    const quitado = alternarEnChaqueta(ejemplo, pinDe(ejemplo, "agua", 7).id);
    expect(espacios(quitado)).toEqual(
      espacios(ejemplo).map((id, i) => (i === 1 ? null : id)),
    );
    const otro = pinDe(ejemplo, "leer", 3);
    expect(espacios(alternarEnChaqueta(quitado, otro.id))[1]).toBe(otro.id);
  });
  it("con la chaqueta llena no hace nada", () => {
    let datos = alternarEnChaqueta(ejemplo, pinDe(ejemplo, "agua", 3).id);
    datos = alternarEnChaqueta(datos, pinDe(ejemplo, "leer", 3).id);
    const extra = pinDe(ejemplo, "leer", 7);
    expect(estadoEnChaqueta(datos, extra)).toBe("llena");
    expect(alternarEnChaqueta(datos, extra.id)).toBe(datos);
    // Pero los puestos se pueden quitar.
    expect(estadoEnChaqueta(datos, pinDe(datos, "agua", 7))).toBe("puesto");
  });
  it("ignora un pin que no existe", () => {
    expect(alternarEnChaqueta(ejemplo, "nada")).toBe(ejemplo);
  });
  it("un repetido cuenta como puesto y tocarlo quita el anterior", () => {
    const nuevo = { ...pinDe(ejemplo, "agua", 7), id: "otro", ganadoEn: hoy };
    const datos = { ...ejemplo, pines: [...ejemplo.pines, nuevo] };
    expect(estadoEnChaqueta(datos, nuevo)).toBe("puesto");
    expect(espacios(alternarEnChaqueta(datos, "otro"))[1]).toBeNull();
  });
});

describe("modelo", () => {
  it("cambiar de chaqueta no mueve los pines", () => {
    const datos = cambiarModelo(ejemplo, "bomber");
    expect(datos.chaqueta.modelo).toBe("bomber");
    expect(espacios(datos)).toEqual(espacios(ejemplo));
  });
  it("las flechas dan la vuelta", () => {
    expect(modeloVecino("cortaviento", 1)).toBe("universitaria");
    expect(modeloVecino("universitaria", -1)).toBe("cortaviento");
  });
});

describe("coherencia con los pines", () => {
  it("desmarcar un hábito saca de la chaqueta el pin que se pierde", () => {
    const { datos, pinesGanados } = alternarHabito(ejemplo, "caminar", hoy, hoy);
    const puesto = alternarEnChaqueta(datos, pinesGanados[0].id);
    expect(espacios(puesto)[4]).toBe(pinesGanados[0].id);
    const desmarcado = alternarHabito(puesto, "caminar", hoy, hoy).datos;
    expect(espacios(desmarcado)).toEqual(espacios(ejemplo));
  });
  it("también al corregir un día anterior", () => {
    const { datos, pinesGanados } = alternarHabito(ejemplo, "caminar", sumarDias(hoy, -3), hoy);
    const puesto = alternarEnChaqueta(datos, pinesGanados[0].id);
    const corregido = alternarHabito(puesto, "caminar", sumarDias(hoy, -1), hoy).datos;
    expect(espacios(corregido)).not.toContain(pinesGanados[0].id);
  });
  it("eliminar un hábito deja sus pines puestos", () => {
    expect(espacios(eliminarHabito(ejemplo, "leer"))).toEqual(espacios(ejemplo));
  });
  it("la chaqueta vacía parte con la universitaria", () => {
    expect(chaquetaVacia()).toEqual({
      modelo: "universitaria",
      espacios: [null, null, null, null, null, null, null, null],
    });
  });
});
