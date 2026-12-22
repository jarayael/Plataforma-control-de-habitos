import { estadoEnChaqueta, tipoDePin, type EstadoPin } from "./chaqueta";
import { DIA_PERFECTO } from "./datos";
import { calcularRacha, fechasDe, HITOS, MATERIAL_POR_HITO, proximoHito } from "./racha";
import type { Categoria, Datos, Fecha, Hito, Icono, Material, Pin } from "./tipos";

/** Un lugar de la colección: un tipo de pin, ganado o por ganar. */
export interface Casilla {
  clave: string;
  nombre: string;
  categoria: Categoria;
  icono: Icono;
  material: Material;
  hito?: Hito;
  /** El más reciente de los ganados de este tipo; null si falta. */
  pin: Pin | null;
  veces: number;
  /** null si falta ganarlo. */
  estado: EstadoPin | null;
}

export interface Fila {
  id: string;
  nombre: string;
  categoria: Categoria;
  /** null si el hábito fue eliminado. */
  racha: number | null;
  casillas: Casilla[];
}

export interface Coleccion {
  filas: Fila[];
  especiales: Casilla[];
  ganados: number;
  total: number;
}

function casillaGanada(datos: Datos, iguales: Pin[]): Casilla {
  // En un mismo día manda el último de la lista.
  const pin = iguales.reduce((a, b) => (b.ganadoEn >= a.ganadoEn ? b : a));
  return {
    clave: tipoDePin(pin),
    nombre: pin.nombre,
    categoria: pin.categoria,
    icono: pin.icono,
    material: pin.material,
    hito: pin.hito,
    pin,
    veces: iguales.length,
    estado: estadoEnChaqueta(datos, pin),
  };
}

export function coleccion(datos: Datos, hoy: Fecha): Coleccion {
  const porTipo = new Map<string, Pin[]>();
  for (const pin of datos.pines) {
    const tipo = tipoDePin(pin);
    porTipo.set(tipo, [...(porTipo.get(tipo) ?? []), pin]);
  }
  const ganadas = [...porTipo.values()].map((p) => casillaGanada(datos, p));
  const deHabito = (id: string, hito: Hito) =>
    ganadas.find((c) => !c.pin!.especial && c.pin!.habitoId === id && c.hito === hito);

  const actuales = datos.habitos.map((h): Fila => ({
    id: h.id,
    nombre: h.nombre,
    categoria: h.categoria,
    racha: calcularRacha(fechasDe(datos.registros, h.id), hoy),
    casillas: HITOS.map((hito) => {
      const ganada = deHabito(h.id, hito);
      if (ganada) return { ...ganada, nombre: h.nombre };
      return {
        clave: `habito ${h.id} ${hito}`,
        nombre: h.nombre,
        categoria: h.categoria,
        icono: h.icono,
        material: MATERIAL_POR_HITO[hito],
        hito,
        pin: null,
        veces: 0,
        estado: null,
      };
    }),
  }));

  const idsActuales = new Set(datos.habitos.map((h) => h.id));
  const idsEliminados = new Set(
    datos.pines.flatMap((p) =>
      !p.especial && p.hito && p.habitoId && !idsActuales.has(p.habitoId)
        ? [p.habitoId]
        : [],
    ),
  );
  const eliminadas = [...idsEliminados].map((id): Fila => {
    const casillas = HITOS.flatMap((hito) => deHabito(id, hito) ?? []);
    const { nombre, categoria } = casillas.at(-1)!;
    return { id, nombre, categoria, racha: null, casillas };
  });

  const especiales = ganadas.filter((c) => c.pin!.especial);
  const perfecto = especiales.find((c) => c.pin!.especial === DIA_PERFECTO) ?? {
    clave: DIA_PERFECTO,
    nombre: "Día perfecto",
    categoria: "mente",
    icono: "estrella",
    material: "oro",
    pin: null,
    veces: 0,
    estado: null,
  } satisfies Casilla;

  const filas = [...actuales, ...eliminadas];
  const visibles = [perfecto, ...especiales.filter((c) => c !== perfecto)];
  const todas = [...filas.flatMap((f) => f.casillas), ...visibles];
  return {
    filas,
    especiales: visibles,
    ganados: todas.filter((c) => c.pin).length,
    total: todas.length,
  };
}

export interface Cercano {
  id: string;
  nombre: string;
  categoria: Categoria;
  icono: Icono;
  racha: number;
  hito: Hito;
  material: Material;
}

/** Los hábitos con racha a los que menos días les faltan para otro pin. */
export function masCercanos(datos: Datos, hoy: Fecha, n = 2): Cercano[] {
  return datos.habitos
    .flatMap((h): Cercano[] => {
      const racha = calcularRacha(fechasDe(datos.registros, h.id), hoy);
      const hito = proximoHito(racha);
      if (racha === 0 || hito === null) return [];
      const { id, nombre, categoria, icono } = h;
      return [
        { id, nombre, categoria, icono, racha, hito, material: MATERIAL_POR_HITO[hito] },
      ];
    })
    .sort((a, b) => a.hito - a.racha - (b.hito - b.racha))
    .slice(0, n);
}

export function textoCercanos(cercanos: readonly Cercano[]): {
  titulo: string;
  texto: string;
} {
  if (cercanos.length === 0)
    return {
      titulo: "Tus próximos pines",
      texto: "Empieza una racha y tu próximo pin aparecerá aquí.",
    };
  if (cercanos.every((c) => c.hito - c.racha === 1))
    return {
      titulo: "A un día de ganar",
      texto: `Te falta un solo día para ${cercanos.length === 1 ? "este" : "estos dos"}.`,
    };
  return { titulo: "Tus próximos pines", texto: "Los que tienes más cerca." };
}
