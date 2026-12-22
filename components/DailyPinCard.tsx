import { animoNubi, diaCompleto } from "@/lib/mensajes";
import type { Prefs } from "@/lib/tipos";
import { Nubi } from "./Nubi";

interface Props {
  hechos: number;
  total: number;
  abierta: boolean;
  prefs: Prefs;
  onAbrir: () => void;
}

/** La cajita sola, para cuando Nubi está oculta. */
function Cajita() {
  return (
    <svg width="72" height="64" viewBox="0 0 110 96" aria-hidden="true">
      <g stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round">
        <path d="M15 38 L95 38 L95 88 L15 88 Z" fill="#E8693F" />
        <path d="M10 26 L100 26 L100 40 L10 40 Z" fill="#F08A64" />
        <path d="M48 26 L62 26 L62 88 L48 88 Z" fill="#FFD9A0" />
      </g>
      <path
        d="M55 26 C44 8 30 10 34 20 C37 26 48 26 55 26 C62 26 73 26 76 20 C80 10 66 8 55 26 Z"
        fill="none"
        stroke="#FFD9A0"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DailyPinCard({ hechos, total, abierta, prefs, onAbrir }: Props) {
  const lista = diaCompleto(hechos, total) && !abierta;
  const texto = abierta
    ? "Ya abriste la cajita de hoy. Mañana te espera otra."
    : total === 0
      ? "Agrega hábitos, complétalos y abre una cajita con un pin sorpresa."
      : total === 1
        ? "Completa tu hábito y abre una cajita con un pin sorpresa."
        : `Completa tus ${total} hábitos y abre una cajita con un pin sorpresa.`;
  return (
    <section
      aria-labelledby="pin-del-dia"
      className="relative flex flex-col gap-2.5 overflow-hidden rounded-[20px] bg-ink p-[22px] text-white shadow-solid-coral"
    >
      <svg
        aria-hidden="true"
        width="90"
        height="40"
        viewBox="0 0 90 40"
        shapeRendering="crispEdges"
        className="absolute top-3.5 right-3.5"
      >
        <path d="M10 10h3v3h-3zM40 4h2v2h-2zM70 16h3v3h-3zM84 4h2v2h-2zM56 30h2v2h-2z" fill="#FFE3B0" />
        <path d="M26 22h3v9h-3zM23 25h9v3h-9z" fill="#FFFFFF" />
      </svg>
      <h2 id="pin-del-dia" className="font-serif text-[30px] leading-none">
        Pin del día
      </h2>
      <p className="text-[14px] leading-normal text-on-ink">{texto}</p>
      <div className="flex items-center justify-between gap-3">
        {prefs.mostrarNubi ? (
          <Nubi pose="cajita" mood={animoNubi(hechos, total)} tono={prefs.tono} />
        ) : (
          <Cajita />
        )}
        {lista ? (
          <button
            type="button"
            onClick={onAbrir}
            className="inline-flex min-h-11 items-center rounded-full bg-peach px-[18px] text-[14px] font-bold text-ink"
          >
            Abrir cajita
          </button>
        ) : (
          <span className="font-pixel text-[13px] text-peach">
            {abierta ? "CAJITA ABIERTA" : `${hechos}/${total} · INSERT COIN`}
          </span>
        )}
      </div>
    </section>
  );
}
