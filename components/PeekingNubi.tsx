import type { Animo, Prefs } from "@/lib/tipos";
import { Nubi } from "./Nubi";

interface Props {
  mood: Animo;
  frase: string;
  prefs: Prefs;
}

/** Nubi asomada sobre el borde de un panel, con su globo de diálogo. */
export function PeekingNubi({ mood, frase, prefs }: Props) {
  if (!prefs.mostrarNubi) return null;
  return (
    <>
      <Nubi
        pose="asomada"
        mood={mood}
        tono={prefs.tono}
        className="absolute -top-[74px] left-[60px]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-[62px] left-[186px] rounded-[14px_14px_14px_4px] border-2 border-ink bg-white px-3.5 py-1 font-hand text-[22px] leading-[1.2] font-bold whitespace-nowrap shadow-solid-sm"
      >
        {frase}
      </div>
    </>
  );
}
