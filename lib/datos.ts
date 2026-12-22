import { ordenarChaqueta } from "./chaqueta";
import { sumarDias, ultimosDias } from "./fechas";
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

export const DIA_PERFECTO = "dia-perfecto";

/** Resultado de una acción que puede entregar pines. */
export interface Resultado {
  datos: Datos;
  pinesGanados: Pin[];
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
 * Marca o desmarca un hábito en uno de los últimos 7 días.
 *
 * Al marcar, entrega los hitos que la racha actual alcanza con ese cambio y que
 * no se habían premiado en la misma racha. Al desmarcar, retira los pines
 * ganados hoy que la racha ya no alcanza: así un toque por error no regala
 * pines. Los de días anteriores se conservan, y los que se pierden también
 * salen de la chaqueta.
 */
export function alternarHabito(
  datos: Datos,
  habitoId: string,
  fecha: Fecha,
  hoy: Fecha,
): Resultado {
  const habito = datos.habitos.find((h) => h.id === habitoId);
  if (!habito || !ultimosDias(hoy, 7).includes(fecha))
    return { datos, pinesGanados: [] };

  const fechas = fechasDe(datos.registros, habitoId);
  const antes = calcularRacha(fechas, hoy);

  if (fechas.delete(fecha)) {
    const racha = calcularRacha(fechas, hoy);
    const pines = datos.pines.filter(
      (p) =>
        !(
          p.habitoId === habitoId &&
          p.ganadoEn === hoy &&
          p.hito &&
          p.hito > racha
        ),
    );
    return {
      datos: {
        ...datos,
        registros: datos.registros.filter(
          (r) => !(r.habitoId === habitoId && r.fecha === fecha),
        ),
        pines,
        chaqueta: ordenarChaqueta(datos.chaqueta, pines),
      },
      pinesGanados: [],
    };
  }

  fechas.add(fecha);
  const racha = calcularRacha(fechas, hoy);
  const ultimo = fechas.has(hoy) ? hoy : sumarDias(hoy, -1);
  const inicio = sumarDias(ultimo, 1 - racha);
  const premiados = new Set(
    datos.pines
      .filter((p) => p.habitoId === habitoId && p.ganadoEn >= inicio)
      .map((p) => p.hito),
  );
  const pinesGanados = HITOS.filter(
    (h) => h > antes && h <= racha && !premiados.has(h),
  ).map(
    (hito): Pin => ({
      id: `${habitoId}-${hito}-${hoy}`,
      nombre: habito.nombre,
      categoria: habito.categoria,
      icono: habito.icono,
      material: MATERIAL_POR_HITO[hito],
      habitoId,
      hito,
      ganadoEn: hoy,
    }),
  );

  return {
    datos: {
      ...datos,
      registros: [...datos.registros, { habitoId, fecha }],
      pines: [...datos.pines, ...pinesGanados],
    },
    pinesGanados,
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
    return { datos, pinesGanados: [] };

  const pin: Pin = {
    id: `${DIA_PERFECTO}-${hoy}`,
    nombre: "Día perfecto",
    categoria: "mente",
    icono: "estrella",
    material: "oro",
    especial: DIA_PERFECTO,
    ganadoEn: hoy,
  };
  return {
    datos: { ...datos, pines: [...datos.pines, pin] },
    pinesGanados: [pin],
  };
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
