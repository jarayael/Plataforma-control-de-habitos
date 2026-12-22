"use client";

import { useRouter } from "next/navigation";
import { celebracionDe } from "@/lib/celebracion";
import type { EstadoPin } from "@/lib/chaqueta";
import { NIVELES } from "@/lib/pines";
import type { Pin, Prefs } from "@/lib/tipos";
import { CelebrationEffects, FONDO } from "./CelebrationEffects";
import { useDialogo } from "./Modal";
import { Nubi } from "./Nubi";
import { Corona, PinBadge } from "./PinBadge";

interface Props {
  pin: Pin;
  /** Define qué hace el botón principal. */
  estado: EstadoPin;
  prefs: Prefs;
  onPrender: (pinId: string) => void;
  onCerrar: () => void;
}

const BOTON: Record<EstadoPin, string> = {
  libre: "Prender en mi chaqueta",
  puesto: "¡Genial!",
  llena: "Ver mi chaqueta",
};

/** Nubi feliz detrás de la tarjeta, con las patitas en el borde. */
function NubiDetras({ corona, prefs }: { corona: boolean; prefs: Prefs }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[130px] h-[130px] overflow-hidden"
      >
        <div className="cl cl-nubi absolute inset-x-0 bottom-0 h-0">
          <Nubi
            pose="asomada"
            mood="feliz"
            tono={prefs.tono}
            className="absolute -top-[76px] left-1/2 -ml-[60px]"
          />
          {corona && (
            <svg
              width="52"
              height="46"
              viewBox="16 -21 48 32"
              className="absolute -top-[94px] left-1/2 -ml-[25px]"
            >
              <Corona />
            </svg>
          )}
        </div>
      </div>
      <Nubi pose="patitas" tono={prefs.tono} className="absolute -top-[9px] left-1/2 -ml-[35px]" />
    </>
  );
}

/** Aviso a pantalla completa al ganar un pin. */
export function Celebration({ pin, estado, prefs, onPrender, onCerrar }: Props) {
  const dialogo = useDialogo(onCerrar);
  const router = useRouter();
  const { etiqueta, frase, pie, efectos } = celebracionDe(pin);
  const conNubi = prefs.mostrarNubi && (efectos === "oro" || efectos === "diamante");

  function accionPrincipal() {
    if (estado === "libre") onPrender(pin.id);
    if (estado === "llena") router.push("/mis-pines");
    onCerrar();
  }

  return (
    <dialog
      {...dialogo}
      aria-labelledby="pin-ganado"
      aria-describedby="pin-ganado-detalle"
      className={`h-dvh max-h-none w-screen max-w-none overflow-x-hidden overflow-y-auto text-ink ${FONDO[efectos]}`}
    >
      <div className="relative flex min-h-full items-center justify-center px-5 pt-[130px] pb-[84px]">
        <CelebrationEffects nivel={efectos} />
        <div className="cl cl-card relative flex w-full max-w-[360px] flex-col items-center gap-3 rounded-[28px] border-2 border-ink bg-card px-[26px] pt-[26px] pb-6 text-center shadow-[8px_8px_0_#2b2350]">
          {conNubi && <NubiDetras corona={efectos === "diamante"} prefs={prefs} />}
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onCerrar}
            className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-full"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2B2350"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <span className="font-pixel text-[12px] tracking-[0.1em] text-ink-muted uppercase">
            {etiqueta}
          </span>
          <PinBadge
            forma={pin.categoria}
            material={pin.material}
            icono={pin.icono}
            tamano={150}
            estrellas={!pin.especial}
            animado
            etiqueta={`Pin de ${pin.material}${pin.hito ? `, nivel ${NIVELES[pin.material].nivel} de 4` : ""}`}
            className="mt-9 mb-[22px]"
          />
          <h2 id="pin-ganado" className="font-serif text-[38px] leading-none">
            ¡Ganaste un pin!
          </h2>
          <p
            id="pin-ganado-detalle"
            className="text-[15px] leading-normal wrap-anywhere text-ink-soft"
          >
            <strong className="font-semibold text-ink">{pin.nombre}</strong>
            <br />
            {frase}
          </p>
          <button
            type="button"
            data-foco
            onClick={accionPrincipal}
            className="min-h-12 w-full rounded-full bg-ink text-[15px] font-semibold text-white shadow-solid-sm-coral"
          >
            {BOTON[estado]}
          </button>
          {pie && (
            <span className="font-pixel text-[12px] text-coral-dark uppercase">{pie}</span>
          )}
        </div>
      </div>
    </dialog>
  );
}
