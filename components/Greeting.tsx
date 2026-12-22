import { etiquetaFecha } from "@/lib/fechas";
import { saludo } from "@/lib/mensajes";
import type { Fecha } from "@/lib/tipos";

interface Props {
  hoy: Fecha;
  hora: number;
  nombre: string;
  hechos: number;
  total: number;
}

export function Greeting({ hoy, hora, nombre, hechos, total }: Props) {
  return (
    <section
      aria-labelledby="saludo"
      className="relative flex flex-col items-center gap-3 px-[clamp(16px,4vw,48px)] pt-9 pb-[76px] text-center text-white text-shadow-sky"
    >
      <div className="font-pixel text-[12px] tracking-[0.14em] uppercase">
        {etiquetaFecha(hoy)}
      </div>
      <h1
        id="saludo"
        className="font-serif text-[clamp(48px,6.4vw,84px)] leading-none tracking-[-0.01em]"
      >
        {saludo(hora)}, <em>{nombre}.</em>
      </h1>
      <p className="max-w-[520px] text-[18px] leading-normal">
        {total === 0
          ? "Agrega un hábito y parte cuando quieras."
          : `Llevas ${hechos} de ${total} hábitos hoy. Uno a la vez, sin apuro.`}
      </p>
    </section>
  );
}
