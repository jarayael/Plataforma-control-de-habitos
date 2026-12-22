import { sumarDias } from "./fechas";
import { HITOS, MATERIAL_POR_HITO } from "./racha";
import type { Datos, Fecha, Habito, Hito, Pin, Registro } from "./tipos";

type Base = Pick<
  Habito,
  "id" | "nombre" | "categoria" | "icono" | "horario"
> & { racha: number; hechoHoy: boolean };

const BASE: Base[] = [
  { id: "agua", nombre: "Beber 2 L de agua", categoria: "salud", icono: "agua", horario: "Todo el día", racha: 9, hechoHoy: true },
  { id: "leer", nombre: "Leer 20 minutos", categoria: "estudio", icono: "leer", horario: "Antes de dormir", racha: 21, hechoHoy: true },
  { id: "caminar", nombre: "Salir a caminar", categoria: "movimiento", icono: "caminar", horario: "Tarde", racha: 2, hechoHoy: false },
  { id: "meditar", nombre: "Meditar", categoria: "mente", icono: "meditar", horario: "Mañana", racha: 0, hechoHoy: false },
  { id: "codigo", nombre: "Programar 1 hora", categoria: "estudio", icono: "codigo", horario: "Lun a vie", racha: 12, hechoHoy: true },
  { id: "dormir", nombre: "Dormir antes de las 00:00", categoria: "descanso", icono: "dormir", horario: "Noche", racha: 5, hechoHoy: false },
];

const DIAS_HISTORIAL = 84;

/** Cuántos hábitos se cumplieron: el mismo patrón del heatmap de la referencia. */
function metaDelDia(i: number): number {
  const v = (i * 7 + (i % 5) * 3 + Math.floor(i / 9)) % 10;
  if (i > 70) return [2, 4, 6][v % 3];
  return v < 2 ? 0 : v < 5 ? 2 : v < 8 ? 4 : 6;
}

function historial(hoy: Fecha): Registro[] {
  const registros: Registro[] = [];
  for (let atras = DIAS_HISTORIAL - 1; atras > 0; atras--) {
    const enRacha = BASE.filter((h) => atras <= h.racha);
    // El día justo antes de la racha queda sin cumplir (si no, sería más larga),
    // y la última semana solo muestra la racha.
    const libres = BASE.filter((h) => atras > h.racha + 1 && atras > 6);
    const faltan = metaDelDia(DIAS_HISTORIAL - 1 - atras) - enRacha.length;
    const fecha = sumarDias(hoy, -atras);
    for (const h of [...enRacha, ...libres.slice(0, Math.max(0, faltan))])
      registros.push({ habitoId: h.id, fecha });
  }
  for (const h of BASE)
    if (h.hechoHoy) registros.push({ habitoId: h.id, fecha: hoy });
  return registros;
}

/** Datos de la primera visita: el estado que muestra la referencia. */
export function datosDeEjemplo(hoy: Fecha): Datos {
  const pin = (
    p: Omit<Pin, "id" | "ganadoEn">,
    atras: number,
  ): Pin => {
    const ganadoEn = sumarDias(hoy, -atras);
    const base = p.especial ?? `${p.habitoId}-${p.hito}`;
    return { ...p, id: `${base}-${ganadoEn}`, ganadoEn };
  };
  /** Los pines que entregó la racha de cada hábito, el día en que tocaban. */
  const deRachas = BASE.flatMap((h) =>
    HITOS.filter((hito) => hito <= h.racha).map((hito) =>
      pin(
        {
          nombre: h.nombre,
          categoria: h.categoria,
          icono: h.icono,
          material: MATERIAL_POR_HITO[hito],
          habitoId: h.id,
          hito,
        },
        h.racha + 1 - hito,
      ),
    ),
  );

  const pines = [
    pin({ nombre: "Madrugador", categoria: "descanso", icono: "sol", material: "plata", especial: "madrugador" }, 14),
    pin({ nombre: "Día perfecto", categoria: "mente", icono: "estrella", material: "oro", especial: "dia-perfecto" }, 11),
    ...deRachas,
  ];
  const idDe = (origen: string, hito?: Hito) =>
    pines.find((p) => (p.habitoId ?? p.especial) === origen && p.hito === hito)!.id;

  return {
    habitos: BASE.map(({ id, nombre, categoria, icono, horario }) => ({
      id,
      nombre,
      categoria,
      icono,
      horario,
      dias: [],
      creadoEn: sumarDias(hoy, 1 - DIAS_HISTORIAL),
    })),
    registros: historial(hoy),
    pines,
    chaqueta: {
      modelo: "universitaria",
      espacios: [
        idDe("leer", 14),
        idDe("agua", 7),
        idDe("dormir", 3),
        idDe("dia-perfecto"),
        null,
        idDe("codigo", 7),
        idDe("madrugador"),
        null,
      ],
    },
    notas: {
      [hoy]:
        "No cortar la racha de lectura: 21 días ya. Mañana, caminar antes de almorzar.",
    },
    prefs: { nombre: "Joaquin", mostrarNubi: true, tono: "atardecer" },
  };
}
