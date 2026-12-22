import { etiquetaFecha } from "@/lib/fechas";
import { saludo } from "@/lib/mensajes";
import type { Fecha } from "@/lib/tipos";
import { PageHeading } from "./PageHeading";

interface Props {
  hoy: Fecha;
  hora: number;
  nombre: string;
  hechos: number;
  total: number;
}

export function Greeting({ hoy, hora, nombre, hechos, total }: Props) {
  return (
    <PageHeading
      etiqueta={etiquetaFecha(hoy)}
      texto={
        total === 0
          ? "Agrega un hábito y parte cuando quieras."
          : `Llevas ${hechos} de ${total} hábitos hoy. Uno a la vez, sin apuro.`
      }
      className="pb-[76px] [&_p]:max-w-[520px]"
    >
      {saludo(hora)}, <em>{nombre}.</em>
    </PageHeading>
  );
}
