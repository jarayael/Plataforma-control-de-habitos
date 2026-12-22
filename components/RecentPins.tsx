import Link from "next/link";
import type { Pin } from "@/lib/tipos";
import { PinBadge } from "./PinBadge";

/** Posiciones del abanico, de izquierda (el más nuevo) a derecha. */
const ABANICO = [
  "left-0 top-11 -rotate-16",
  "left-[18%] top-[18px] -rotate-8",
  "left-[36%] top-1",
  "left-[54%] top-[18px] rotate-8",
  "left-[72%] top-11 rotate-16",
];

export function RecentPins({ pines }: { pines: Pin[] }) {
  return (
    <section
      aria-labelledby="pines-recientes"
      className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5"
    >
      <h2 id="pines-recientes" className="font-serif text-[40px] leading-none">
        Pines recientes
      </h2>
      <p className="text-[15px] leading-normal text-ink-soft">
        Los últimos que ganaste. Prende tus favoritos en tu chaqueta.
      </p>
      <div className="relative h-[180px]">
        {pines.map((p, i) => (
          <div key={p.id} className={`absolute size-[104px] ${ABANICO[i]}`}>
            <PinBadge
              forma={p.categoria}
              material={p.material}
              icono={p.icono}
              tamano={84}
              estrellas={!p.especial}
              className="m-2.5"
              etiqueta={`Pin ${p.nombre}, ${p.material}`}
            />
          </div>
        ))}
      </div>
      <Link
        href="/mis-pines"
        className="inline-flex min-h-12 items-center self-start rounded-full border-2 border-ink bg-card px-5 text-[14px] font-semibold shadow-solid-sm hover:text-coral-dark">
        Ver mi chaqueta →
      </Link>
    </section>
  );
}
