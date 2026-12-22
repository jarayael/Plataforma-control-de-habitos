import type { Casilla } from "@/lib/coleccion";
import type { Animo, Prefs } from "@/lib/tipos";
import { Nubi } from "./Nubi";
import { PinSlot } from "./PinSlot";

interface Props {
  especiales: Casilla[];
  mood: Animo;
  prefs: Prefs;
  onAlternar: (pinId: string) => void;
}

/** Los pines que salen de la cajita. */
export function SpecialPins({ especiales, mood, prefs, onAlternar }: Props) {
  return (
    <section
      aria-labelledby="especiales"
      className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-[24px] border-2 border-ink bg-card px-7 py-[26px] shadow-solid"
    >
      <div className="flex flex-col gap-1">
        <h2 id="especiales" className="font-serif text-[34px] leading-none">
          Especiales
        </h2>
        <span className="text-[14px] text-ink-soft">Salen de la cajita sorpresa.</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-[18px]">
          {especiales.map((c) => (
            <div
              key={c.clave}
              className="flex w-[84px] flex-col items-center gap-[7px] text-center"
            >
              <PinSlot casilla={c} tamano={70} onAlternar={onAlternar} />
              <span aria-hidden="true" className="text-[13px] leading-[1.25] font-semibold">
                {c.nombre}
                {c.veces > 1 && ` ×${c.veces}`}
              </span>
            </div>
          ))}
        </div>
        {prefs.mostrarNubi && (
          <Nubi pose="pin" mood={mood} tono={prefs.tono} className="flex-none" />
        )}
      </div>
    </section>
  );
}
