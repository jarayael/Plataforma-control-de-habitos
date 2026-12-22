import type { HabitoDeHoy } from "@/hooks/useHabits";
import { CATEGORIAS, ICONOS } from "@/lib/pines";
import { PinBadge } from "./PinBadge";
import { WeekPips } from "./WeekPips";

interface Props {
  habito: HabitoDeHoy;
  onAlternar: () => void;
  onCorregir: () => void;
}

export function HabitRow({ habito: h, onAlternar, onCorregir }: Props) {
  const categoria = CATEGORIAS[h.categoria];
  return (
    <li
      className={`flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[14px] border-t-[1.5px] border-lilac-100 px-2.5 py-3.5 transition-colors ${h.hecho ? "bg-row-done" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`flex size-[46px] flex-none items-center justify-center rounded-full ${categoria.fondo}`}
      >
        <svg width="30" height="30" viewBox="22 22 36 36">
          <path
            d={ICONOS[h.icono]}
            fill="none"
            stroke="#2B2350"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="flex min-w-0 flex-[1_1_170px] flex-col gap-0.5 wrap-anywhere">
        <span className="text-[16px] font-semibold">{h.nombre}</span>
        <span className="text-[13px] text-ink-soft">
          {categoria.nombre}
          {h.horario && ` · ${h.horario}`}
        </span>
      </div>
      <div className="flex items-center gap-3.5">
        <WeekPips semana={h.semana} nombre={h.nombre} onCorregir={onCorregir} />
        <span className="min-w-16 text-right font-pixel text-[12px] text-ink-muted uppercase">
          {h.racha} {h.racha === 1 ? "día" : "días"}
        </span>
        <PinBadge
          forma={h.categoria}
          material={h.materialProximo}
          icono={h.icono}
          tamano={34}
          estrellas={false}
          className="m-0.5"
          etiqueta={
            h.proximoHito
              ? `Próximo pin: ${h.materialProximo}, a los ${h.proximoHito} días`
              : "Ya ganaste todos los pines de esta racha"
          }
        />
        <button
          type="button"
          aria-pressed={h.hecho}
          aria-label={
            h.hecho ? `Desmarcar ${h.nombre}` : `Marcar como hecho: ${h.nombre}`
          }
          onClick={onAlternar}
          className={`flex size-[46px] flex-none items-center justify-center rounded-full border-2 border-ink transition-colors ${h.hecho ? "bg-coral text-white" : "bg-white text-check-off"}`}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
        </button>
      </div>
    </li>
  );
}
