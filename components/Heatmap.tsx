import { etiquetaFecha } from "@/lib/fechas";
import type { Celda, Nivel } from "@/lib/heatmap";
import type { Prefs } from "@/lib/tipos";
import { Nubi } from "./Nubi";

const COLOR: Record<Nivel, string> = {
  0: "bg-heat-0",
  1: "bg-heat-1",
  2: "bg-heat-2",
  3: "bg-heat-3",
};

export function Heatmap({ celdas, prefs }: { celdas: Celda[]; prefs: Prefs }) {
  const activos = celdas.filter((c) => c.hechos > 0).length;
  return (
    <section
      aria-labelledby="semanas"
      className="relative box-content flex min-w-0 flex-[1.2_1_420px] flex-col gap-4 rounded-[24px] border-2 border-ink bg-card px-[26px] py-6 shadow-solid"
    >
      {prefs.mostrarNubi && (
        <Nubi pose="durmiendo" tono={prefs.tono} className="absolute -top-[62px] right-9" />
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="semanas" className="font-serif text-[32px] leading-none">
          Últimas 12 semanas
        </h2>
        <div className="flex items-center gap-1.5 text-[13px] text-ink-soft">
          menos
          <span className="box-content size-3.5 rounded-[4px] border border-lilac-200 bg-heat-0" />
          <span className="size-3.5 rounded-[4px] bg-heat-1" />
          <span className="size-3.5 rounded-[4px] bg-heat-2" />
          <span className="size-3.5 rounded-[4px] bg-heat-3" />
          más
        </div>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Mapa de actividad">
        <div
          role="img"
          aria-label={`Cumpliste al menos un hábito en ${activos} de los últimos ${celdas.length} días`}
          className="grid grid-flow-col grid-cols-[repeat(12,24px)] grid-rows-[repeat(7,24px)] gap-1.5"
        >
          {celdas.map((c) => (
            <span
              key={c.fecha}
              title={`${etiquetaFecha(c.fecha)}: ${c.hechos} de ${c.total}`}
              className={`rounded-[5px] border border-lilac-200 ${COLOR[c.nivel]}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
