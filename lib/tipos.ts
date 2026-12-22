export type Categoria =
  | "salud"
  | "mente"
  | "estudio"
  | "movimiento"
  | "descanso";
export type IconoHabito =
  | "agua"
  | "leer"
  | "caminar"
  | "meditar"
  | "codigo"
  | "dormir";
export type Icono = IconoHabito | "estrella" | "sol";
export type Material = "carton" | "metal" | "esmalte" | "oro";
export type Hito = 3 | 7 | 14 | 30;
export type Animo = "curioso" | "normal" | "feliz";
export type Tono = "atardecer" | "durazno" | "lavanda";

/** Fecha local en formato YYYY-MM-DD. */
export type Fecha = string;

export interface Habito {
  id: string;
  nombre: string;
  categoria: Categoria;
  icono: IconoHabito;
  /** Etiqueta libre: "Antes de dormir", "Lun a vie"… */
  horario?: string;
  /** 0-6; vacío = todos los días. Se guarda, pero aún no afecta la racha. */
  dias: number[];
  creadoEn: Fecha;
}

/** Un registro = hábito cumplido ese día. */
export interface Registro {
  habitoId: string;
  fecha: Fecha;
}

/** Guarda nombre, forma e ícono para poder dibujarse aunque se borre el hábito. */
export interface Pin {
  id: string;
  nombre: string;
  categoria: Categoria;
  icono: Icono;
  material: Material;
  habitoId?: string;
  hito?: Hito;
  especial?: string;
  ganadoEn: Fecha;
  enChaqueta: boolean;
}

export interface Prefs {
  nombre: string;
  mostrarNubi: boolean;
  tono: Tono;
}

export interface Datos {
  habitos: Habito[];
  registros: Registro[];
  pines: Pin[];
  notas: Record<Fecha, string>;
  prefs: Prefs;
}
