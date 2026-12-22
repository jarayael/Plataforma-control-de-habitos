import { describe, expect, it } from "vitest";
import {
  animoChaqueta,
  animoNubi,
  fraseChaqueta,
  fraseNubi,
  mensajeProgreso,
  porcentaje,
  saludo,
} from "./mensajes";

it.each([
  [4, "Buenas noches"],
  [5, "Buenos días"],
  [11, "Buenos días"],
  [12, "Buenas tardes"],
  [19, "Buenas tardes"],
  [20, "Buenas noches"],
  [0, "Buenas noches"],
])("saludo a las %i h: %s", (hora, texto) => {
  expect(saludo(hora)).toBe(texto);
});

describe("según el progreso", () => {
  it.each([
    [0, 6, "curioso", "¿empezamos?", "Empieza por el más fácil."],
    [2, 6, "normal", "¡te faltan 4!", "Buen comienzo, sigue así."],
    [3, 6, "normal", "¡te faltan 3!", "Vas por la mitad, la cajita está cerca."],
    [5, 6, "normal", "¡te falta 1!", "Vas por la mitad, la cajita está cerca."],
    [6, 6, "feliz", "¡día perfecto!", "Día perfecto. Tu cajita está lista."],
    [0, 0, "curioso", "¿empezamos?", "Agrega tu primer hábito."],
  ])("%i de %i", (hechos, total, animo, frase, mensaje) => {
    expect(animoNubi(hechos, total)).toBe(animo);
    expect(fraseNubi(hechos, total)).toBe(frase);
    expect(mensajeProgreso(hechos, total)).toBe(mensaje);
  });
  it("calcula el porcentaje sin dividir por cero", () => {
    expect(porcentaje(1, 6)).toBe(17);
    expect(porcentaje(0, 0)).toBe(0);
  });
});

it.each([
  [0, "curioso", "¿prendemos uno?"],
  [1, "normal", "¡quedan 7 espacios!"],
  [7, "normal", "¡queda 1 espacio!"],
  [8, "feliz", "¡chaqueta llena!"],
])("con %i pines puestos: %s, %s", (puestos, animo, frase) => {
  expect(animoChaqueta(puestos, 8)).toBe(animo);
  expect(fraseChaqueta(puestos, 8)).toBe(frase);
});
