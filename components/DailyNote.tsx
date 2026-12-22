import type { Animo, Prefs } from "@/lib/tipos";
import { Nubi } from "./Nubi";

interface Props {
  texto: string;
  inicial: string;
  mood: Animo;
  prefs: Prefs;
  onEscribir: (texto: string) => void;
}

const LETRA =
  "col-start-1 row-start-1 min-h-[60px] w-full font-hand text-[24px] leading-[30px] font-normal whitespace-pre-wrap wrap-break-word";

export function DailyNote({ texto, inicial, mood, prefs, onEscribir }: Props) {
  return (
    <section
      aria-labelledby="nota-del-dia"
      className="paper-lines relative flex -rotate-[1.2deg] flex-col gap-1 rounded-[6px] border-[1.5px] border-lilac-200 px-[22px] pt-[18px] pb-3.5 shadow-note focus-within:border-lavender"
    >
      {prefs.mostrarNubi && (
        <Nubi
          pose="nota"
          mood={mood}
          tono={prefs.tono}
          className="pointer-events-none absolute -bottom-[34px] -left-[30px]"
        />
      )}
      <h2
        id="nota-del-dia"
        className="font-pixel text-[12px] tracking-[0.1em] text-ink-soft"
      >
        NOTA DEL DÍA
      </h2>
      {/* El texto invisible da la altura; el textarea ocupa la misma celda. */}
      <div className="grid">
        <div aria-hidden="true" className={`${LETRA} invisible`}>
          {texto + "\u200b"}
        </div>
        <textarea
          aria-labelledby="nota-del-dia"
          value={texto}
          onChange={(e) => onEscribir(e.target.value)}
          placeholder="Escribe algo para hoy…"
          rows={1}
          className={`${LETRA} resize-none overflow-hidden bg-transparent outline-none placeholder:text-ink-soft`}
        />
      </div>
      <span className="self-end font-hand text-[28px] text-coral-dark">— {inicial}.</span>
    </section>
  );
}
