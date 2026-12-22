import type { DiaSemana } from "@/lib/racha";

interface Props {
  semana: DiaSemana[];
  nombre: string;
  onCorregir: () => void;
}

/** Color de un cuadrito; también lo usa el modal para corregir días. */
export function colorDia(hecho: boolean, esHoy: boolean): string {
  if (esHoy) return hecho ? "bg-coral" : "bg-white";
  return hecho ? "bg-lavender" : "bg-heat-0";
}

/**
 * Los últimos 7 días; el último cuadrito es hoy. Son muy chicos para tocarlos
 * uno a uno, así que toda la tira abre los mismos días en grande. El margen
 * negativo agranda el área táctil sin mover la fila.
 */
export function WeekPips({ semana, nombre, onCorregir }: Props) {
  const cumplidos = semana.filter((d) => d.hecho).length;
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Corregir los últimos 7 días de ${nombre}: ${cumplidos} cumplidos`}
      title="Corregir días"
      onClick={onCorregir}
      className="-mx-1.5 flex min-h-11 items-center gap-[3px] rounded-[10px] px-1.5"
    >
      {semana.map(({ fecha, hecho }, i) => (
        <span
          key={fecha}
          className={`size-2.5 border-[1.5px] border-ink ${colorDia(hecho, i === semana.length - 1)}`}
        />
      ))}
    </button>
  );
}
