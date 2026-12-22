import type { ReactNode } from "react";
import type { HabitoDeHoy } from "@/hooks/useHabits";
import { animoNubi, fraseNubi } from "@/lib/mensajes";
import type { Prefs } from "@/lib/tipos";
import { HabitRow } from "./HabitRow";
import { Nubi } from "./Nubi";

interface Props {
  habitos: HabitoDeHoy[];
  hechos: number;
  prefs: Prefs;
  onAlternar: (id: string) => void;
  onCorregir: (id: string) => void;
  onNuevo: () => void;
  /** Tarjetas de la columna lateral. */
  children: ReactNode;
}

export function TodayPanel({ habitos, hechos, prefs, onAlternar, onCorregir, onNuevo, children }: Props) {
  const total = habitos.length;
  return (
    <section
      aria-label="Panel de hoy"
      className="relative flex flex-wrap gap-8 rounded-[28px] border-2 border-ink bg-card p-[clamp(20px,3vw,36px)] shadow-panel"
    >
      {prefs.mostrarNubi && (
        <>
          <Nubi
            pose="asomada"
            mood={animoNubi(hechos, total)}
            tono={prefs.tono}
            className="absolute -top-[74px] left-[60px]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-[62px] left-[186px] rounded-[14px_14px_14px_4px] border-2 border-ink bg-white px-3.5 py-1 font-hand text-[22px] leading-[1.2] font-bold whitespace-nowrap shadow-solid-sm"
          >
            {fraseNubi(hechos, total)}
          </div>
        </>
      )}
      <div className="flex min-w-0 flex-[1.6_1_460px] flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-serif text-[46px] leading-none">Hoy</h2>
            <span className="text-[14px] text-ink-soft">
              {hechos} de {total} completados
            </span>
          </div>
          <button
            type="button"
            onClick={onNuevo}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[14px] font-semibold text-white shadow-solid-sm-coral"
          >
            + Nuevo hábito
          </button>
        </div>
        {total === 0 ? (
          <p className="border-t-[1.5px] border-lilac-100 py-8 text-center text-[15px] text-ink-soft">
            Todavía no tienes hábitos. Agrega el primero para empezar tu racha.
          </p>
        ) : (
          <ul className="flex flex-col">
            {habitos.map((h) => (
              <HabitRow
                key={h.id}
                habito={h}
                onAlternar={() => onAlternar(h.id)}
                onCorregir={() => onCorregir(h.id)}
              />
            ))}
          </ul>
        )}
      </div>
      <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-5">{children}</aside>
    </section>
  );
}
