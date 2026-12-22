import type { Casilla } from "@/lib/coleccion";
import { PinBadge } from "./PinBadge";

interface Props {
  casilla: Casilla;
  /** Lado del pin; la casilla deja 9px por lado. */
  tamano: number;
  onAlternar: (pinId: string) => void;
}

function describir(c: Casilla): string {
  const partes = [
    c.pin ? "" : "Por ganar: ",
    `${c.nombre}, pin de ${c.material}`,
    c.hito ? `, ${c.hito} días` : "",
    c.veces > 1 ? `, ganado ${c.veces} veces` : "",
    c.estado === "llena"
      ? ". Chaqueta llena: quita un pin para prender este"
      : "",
  ];
  return partes.join("");
}

/** Un pin de la colección: se toca para prenderlo o quitarlo de la chaqueta. */
export function PinSlot({ casilla: c, tamano, onAlternar }: Props) {
  const lado = { width: tamano + 18, height: tamano + 18 };
  const pin = (
    <PinBadge
      forma={c.categoria}
      material={c.material}
      icono={c.icono}
      tamano={tamano}
      estrellas={c.hito !== undefined}
      porGanar={!c.pin}
    />
  );

  if (!c.pin)
    return (
      <span
        role="img"
        aria-label={describir(c)}
        style={lado}
        className="flex items-center justify-center"
      >
        {pin}
      </span>
    );

  const { id } = c.pin;
  const puesto = c.estado === "puesto";
  return (
    <button
      type="button"
      aria-pressed={puesto}
      aria-disabled={c.estado === "llena" || undefined}
      aria-label={describir(c)}
      onClick={() => onAlternar(id)}
      style={lado}
      className={`relative flex items-center justify-center rounded-[18px] border-2 aria-disabled:cursor-not-allowed ${puesto ? "border-coral bg-row-done" : "border-transparent"}`}
    >
      {pin}
      {puesto && (
        <span
          aria-hidden="true"
          className="absolute -top-[5px] -right-[5px] flex size-5 items-center justify-center rounded-full border-2 border-ink bg-coral"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12.5l5.5 5.5L20 6" />
          </svg>
        </span>
      )}
    </button>
  );
}
