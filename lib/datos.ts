import { calcularRacha, fechasDe, HITOS, MATERIAL_POR_HITO } from "./racha";
import { diaCompleto } from "./mensajes";
import type {
  Categoria,
  Datos,
  Fecha,
  IconoHabito,
  Pin,
  Registro,
} from "./tipos";

const ICONO_POR_CATEGORIA: Record<Categoria, IconoHabito> = {
  salud: "agua",
  mente: "meditar",
  estudio: "leer",
  movimiento: "caminar",
  descanso: "dormir",
};

const DIA_PERFECTO = "dia-perfecto";

/** Resultado de una acción que puede entregar un pin. */
export interface Resultado {
  datos: Datos;
  pinGanado: Pin | null;
}

export interface NuevoHabito {
  nombre: string;
  categoria: Categoria;
  horario?: string;
}

export function hechosEn(
  registros: readonly Registro[],
  fecha: Fecha,
): Set<string> {
  return new Set(
    registros.filter((r) => r.fecha === fecha).map((r) => r.habitoId),
  );
}

/**
 * Marca o desmarca un hábito. Al marcar, entrega el pin si la racha llega a un
 * hito. Al desmarcar, retira el pin de hito ganado hoy: así un toque por error
 * no regala un pin ni lo duplica al volver a marcar.
 */
export function alternarHabito(
  datos: Datos,
  habitoId: string,
  hoy: Fecha,
): Resultado {
  const habito = datos.habitos.find((h) => h.id === habitoId);
  if (!habito) return { datos, pinGanado: null };

  if (hechosEn(datos.registros, hoy).has(habitoId)) {
    return {
      datos: {
        ...datos,
        registros: datos.registros.filter(
          (r) => !(r.habitoId === habitoId && r.fecha === hoy),
        ),
        pines: datos.pines.filter(
          (p) => !(p.habitoId === habitoId && p.hito && p.ganadoEn === hoy),
        ),
      },
      pinGanado: null,
    };
  }

  const registros = [...datos.registros, { habitoId, fecha: hoy }];
  const racha = calcularRacha(fechasDe(registros, habitoId), hoy);
  const hito = HITOS.find((h) => h === racha);
  const pinGanado: Pin | null = hito
    ? {
        id: `${habitoId}-${hito}-${hoy}`,
        nombre: habito.nombre,
        categoria: habito.categoria,
        icono: habito.icono,
        material: MATERIAL_POR_HITO[hito],
        habitoId,
        hito,
        ganadoEn: hoy,
        enChaqueta: false,
      }
    : null;

  return {
    datos: {
      ...datos,
      registros,
      pines: pinGanado ? [...datos.pines, pinGanado] : datos.pines,
    },
    pinGanado,
  };
}

export function cajitaAbierta(datos: Datos, hoy: Fecha): boolean {
  return datos.pines.some(
    (p) => p.especial === DIA_PERFECTO && p.ganadoEn === hoy,
  );
}

/** Entrega "Día perfecto" una vez al día y solo con todos los hábitos hechos. */
export function abrirCajita(datos: Datos, hoy: Fecha): Resultado {
  const hechos = hechosEn(datos.registros, hoy).size;
  if (!diaCompleto(hechos, datos.habitos.length) || cajitaAbierta(datos, hoy))
    return { datos, pinGanado: null };

  const pinGanado: Pin = {
    id: `${DIA_PERFECTO}-${hoy}`,
    nombre: "Día perfecto",
    categoria: "mente",
    icono: "estrella",
    material: "oro",
    especial: DIA_PERFECTO,
    ganadoEn: hoy,
    enChaqueta: false,
  };
  return { datos: { ...datos, pines: [...datos.pines, pinGanado] }, pinGanado };
}

export function agregarHabito(
  datos: Datos,
  nuevo: NuevoHabito,
  id: string,
  hoy: Fecha,
): Datos {
  const nombre = nuevo.nombre.trim();
  if (!nombre) return datos;
  return {
    ...datos,
    habitos: [
      ...datos.habitos,
      {
        id,
        nombre,
        categoria: nuevo.categoria,
        icono: ICONO_POR_CATEGORIA[nuevo.categoria],
        horario: nuevo.horario?.trim() || undefined,
        dias: [],
        creadoEn: hoy,
      },
    ],
  };
}

/** Borra el hábito y sus registros; los pines ganados se conservan. */
export function eliminarHabito(datos: Datos, habitoId: string): Datos {
  return {
    ...datos,
    habitos: datos.habitos.filter((h) => h.id !== habitoId),
    registros: datos.registros.filter((r) => r.habitoId !== habitoId),
  };
}

export function guardarNota(datos: Datos, fecha: Fecha, texto: string): Datos {
  return { ...datos, notas: { ...datos.notas, [fecha]: texto } };
}

/** Los más nuevos primero; en un mismo día, manda el último ganado. */
export function pinesRecientes(pines: readonly Pin[], n = 5): Pin[] {
  return [...pines]
    .reverse()
    .sort((a, b) => b.ganadoEn.localeCompare(a.ganadoEn))
    .slice(0, n);
}
