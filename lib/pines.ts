import niveles from "./pines-niveles.json";
import type { Categoria, Hito, Icono, Material } from "./tipos";

/** Formas e íconos de la referencia, en un viewBox de 80×80. */
export const FORMAS: Record<Categoria, string> = {
  salud: "M40 6 C52 24 64 36 64 50 A24 24 0 0 1 16 50 C16 36 28 24 40 6 Z",
  mente: "M40 10 A30 30 0 1 1 39.9 10 Z",
  estudio: "M40 8 L68 24 L68 56 L40 72 L12 56 L12 24 Z",
  movimiento:
    "M40 6 L49 29 L74 30 L54 45 L61 70 L40 56 L19 70 L26 45 L6 30 L31 29 Z",
  descanso: "M40 8 L66 16 L64 46 C62 60 52 68 40 74 C28 68 18 60 16 46 L14 16 Z",
};

export const ICONOS: Record<Icono, string> = {
  agua: "M32 36 L48 36 L46 58 L34 58 Z M33 44 L47 44",
  leer: "M28 32 C34 30 38 31 40 34 C42 31 46 30 52 32 L52 50 C46 48 42 49 40 52 C38 49 34 48 28 50 Z M40 34 L40 52",
  caminar: "M30 50 L30 43 C35 43 37 40 39 37 L44 40 C45 44 49 45 51 46 L51 50 Z",
  meditar: "M45 28 A13 13 0 1 0 52 48 A10 10 0 0 1 45 28 Z",
  codigo: "M34 34 L28 40 L34 46 M46 34 L52 40 L46 46 M42 32 L38 48",
  dormir: "M31 30 L41 30 L31 42 L41 42 M43 40 L50 40 L43 48 L50 48",
  estrella:
    "M40 28 L43.5 36 L52 36.5 L45.5 42 L47.5 50 L40 45.5 L32.5 50 L34.5 42 L28 36.5 L36.5 36 Z",
  sol: "M40 34 A6 6 0 1 1 39.9 34 Z M40 26 L40 29 M40 51 L40 54 M28 40 L31 40 M49 40 L52 40 M31.5 31.5 L33.5 33.5 M46.5 46.5 L48.5 48.5 M31.5 48.5 L33.5 46.5 M46.5 33.5 L48.5 31.5",
};

interface Nivel {
  nivel: number;
  hito: Hito;
  aro: string;
  /** Colores de las 4 franjas de la cara; se cortan en CORTES. */
  franjas: string[];
  bordeBlanco: boolean;
  rayos: boolean;
  corona: boolean;
  colorEstrellas: string;
  estrellas: string[];
}

/** Marco de cada material, copiado de docs/diseno/datos/pines-niveles.json. */
export const NIVELES = niveles.materiales as Record<Material, Nivel>;
export const CORTES: number[] = niveles.franjas.cortes;
export const RAYOS: string = niveles.rayos;
export const CORONA: string = niveles.corona;
export const REFLEJOS: Record<Categoria, string> = niveles.reflejoPorCategoria;

/** Nombre visible y clase del círculo de cada categoría. */
export const CATEGORIAS: Record<Categoria, { nombre: string; fondo: string }> = {
  salud: { nombre: "Salud", fondo: "bg-cat-salud" },
  mente: { nombre: "Mente", fondo: "bg-cat-mente" },
  estudio: { nombre: "Estudio", fondo: "bg-cat-estudio" },
  movimiento: { nombre: "Movimiento", fondo: "bg-cat-movimiento" },
  descanso: { nombre: "Descanso", fondo: "bg-cat-descanso" },
};
