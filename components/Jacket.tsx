import Image from "next/image";
import { useRef } from "react";
import type { Vista } from "@/hooks/useHabits";
import {
  ANCHO_ESPACIO,
  ESPACIOS,
  MODELOS,
  modeloVecino,
  VIEWBOX_CHAQUETA,
} from "@/lib/chaqueta";
import type { ModeloChaqueta } from "@/lib/tipos";
import { PinBadge } from "./PinBadge";

interface Props {
  chaqueta: Vista["chaqueta"];
  onQuitar: (pinId: string) => void;
  onCambiar: (modelo: ModeloChaqueta) => void;
}

const [X0, Y0, ANCHO, ALTO] = VIEWBOX_CHAQUETA;
const dibujo = (modelo: ModeloChaqueta) => `/chaquetas/${modelo}.svg`;
const porcentaje = (parte: number, total: number) => `${(parte / total) * 100}%`;

function Flecha({ hacia, onClick }: { hacia: "anterior" | "siguiente"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={`Chaqueta ${hacia}`}
      onClick={onClick}
      className="flex size-11 flex-none items-center justify-center rounded-full border-2 border-ink bg-white shadow-solid-sm"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2B2350"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={hacia === "anterior" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export function Jacket({ chaqueta: { modelo, puestos }, onQuitar, onCambiar }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const actual = MODELOS.find((m) => m.id === modelo)!;
  const cuantos = puestos.filter(Boolean).length;

  return (
    <section
      aria-labelledby="mi-chaqueta"
      className="flex min-w-0 flex-[1.2_1_380px] flex-col gap-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="mi-chaqueta" className="font-serif text-[46px] leading-none">
          Mi chaqueta
        </h2>
        <span role="status" className="text-[14px] text-ink-soft">
          {actual.nombre} · {cuantos} de {ESPACIOS} pines puestos
        </span>
      </div>

      <div
        ref={caja}
        role="group"
        aria-label="Pines en la chaqueta"
        tabIndex={-1}
        className="flex flex-auto items-center justify-center rounded-[20px] border-[1.5px] border-lilac-200 bg-lilac-50 px-2 py-3.5"
      >
        <div
          className="relative w-full max-w-[440px]"
          style={{ aspectRatio: `${ANCHO} / ${ALTO}` }}
        >
          <Image
            src={dibujo(modelo)}
            alt=""
            width={ANCHO}
            height={ALTO}
            loading="eager"
            className="block size-full"
          />
          {actual.espacios.map(({ x, y, giro }, i) => {
            const pin = puestos[i];
            return (
              <div
                key={i}
                className="absolute aspect-square"
                style={{
                  left: porcentaje(x - X0 - ANCHO_ESPACIO / 2, ANCHO),
                  top: porcentaje(y - Y0 - ANCHO_ESPACIO / 2, ALTO),
                  width: porcentaje(ANCHO_ESPACIO, ANCHO),
                  rotate: `${giro}deg`,
                }}
              >
                {pin ? (
                  <button
                    type="button"
                    aria-label={`Quitar de la chaqueta: ${pin.nombre}, pin de ${pin.material}${pin.hito ? `, ${pin.hito} días` : ""}`}
                    onClick={() => {
                      onQuitar(pin.id);
                      // El botón desaparece: el foco pasa a la chaqueta.
                      caja.current?.focus();
                    }}
                    className="block size-full rounded-full"
                  >
                    <PinBadge
                      forma={pin.categoria}
                      material={pin.material}
                      icono={pin.icono}
                      tamano="86%"
                      estrellas={!pin.especial}
                      className="m-[7%]"
                    />
                  </button>
                ) : (
                  <span
                    aria-hidden="true"
                    className="m-[8%] block size-[84%] rounded-full border-2 border-dashed border-lilac-200"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div
        role="group"
        aria-label="Elegir chaqueta"
        className="flex items-center justify-center gap-2.5"
      >
        <Flecha hacia="anterior" onClick={() => onCambiar(modeloVecino(modelo, -1))} />
        {MODELOS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-label={m.nombre}
            aria-pressed={m.id === modelo}
            onClick={() => onCambiar(m.id)}
            className="flex max-w-[98px] min-w-0 flex-[1_1_0] flex-col items-center gap-1 rounded-[16px] border-2 border-lilac-200 bg-card px-1 pt-2 pb-[7px] text-[12px] font-semibold aria-pressed:border-coral aria-pressed:bg-row-done"
          >
            <Image
              src={dibujo(m.id)}
              alt=""
              width={56}
              height={63}
              loading="eager"
              className="max-w-none"
            />
            <span className="max-[520px]:hidden">{m.nombre}</span>
          </button>
        ))}
        <Flecha hacia="siguiente" onClick={() => onCambiar(modeloVecino(modelo, 1))} />
      </div>

      <p className="text-[14px] leading-normal text-ink-soft">
        Toca un pin de tu colección para prenderlo. Tócalo en la chaqueta para quitarlo.
      </p>
    </section>
  );
}
