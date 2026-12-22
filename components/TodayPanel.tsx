import type { ReactNode } from "react";
import type { HabitoDeHoy } from "@/hooks/useHabits";
import { animoNubi, fraseNubi } from "@/lib/mensajes";
import type { Prefs } from "@/lib/tipos";
import { HabitRow } from "./HabitRow";
import { PANEL } from "./AppShell";
import { PeekingNubi } from "./PeekingNubi";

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
      className={`${PANEL} gap-8`}
    >
      <PeekingNubi
        mood={animoNubi(hechos, total)}
        frase={fraseNubi(hechos, total)}
        prefs={prefs}
      />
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
