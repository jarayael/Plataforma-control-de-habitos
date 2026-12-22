import efectos from "@/lib/efectos.json";
import type { Material } from "@/lib/tipos";
import { SunsetBackground } from "./SunsetBackground";

type Pieza = [number, number, number, number, string, "estrella" | "cuadro"];

const CHISPAS = {
  cobre: efectos.cobre,
  plata: efectos.plata,
  oro: efectos.oro,
  diamante: [],
} as unknown as Record<Material, Pieza[]>;
const LLUVIA = efectos.lluvia as unknown as Pieza[];

export const FONDO: Record<Material, string> = {
  cobre: "bg-[#5e519f]",
  plata: "bg-[#54479a]",
  oro: "bg-[#463a8c]",
  diamante: "bg-[#33378f]",
};

/** 14 triángulos desde el centro, en un viewBox de -100 a 100. */
const RAYOS_DE_LUZ =
  "M0 0 L13.4 -99.1 L35.1 -93.6 Z M0 0 L55.1 -83.5 L72.3 -69.1 Z M0 0 L85.8 -51.3 L95.1 -30.9 Z M0 0 L99.6 -9.0 L99.1 13.4 Z M0 0 L93.6 35.1 L83.5 55.1 Z M0 0 L69.1 72.3 L51.3 85.8 Z M0 0 L30.9 95.1 L9.0 99.6 Z M0 0 L-13.4 99.1 L-35.1 93.6 Z M0 0 L-55.1 83.5 L-72.3 69.1 Z M0 0 L-85.8 51.3 L-95.1 30.9 Z M0 0 L-99.6 9.0 L-99.1 -13.4 Z M0 0 L-93.6 -35.1 L-83.5 -55.1 Z M0 0 L-69.1 -72.3 L-51.3 -85.8 Z M0 0 L-30.9 -95.1 L-9.0 -99.6 Z";

function Pixel({ lado, color, forma }: { lado: number; color: string; forma: Pieza[5] }) {
  if (forma === "cuadro")
    return <span className="block" style={{ width: lado, height: lado, background: color }} />;
  return (
    <svg width={lado} height={lado} viewBox="0 0 9 9" shapeRendering="crispEdges" className="block">
      <path d="M3 0h3v9H3zM0 3h9v3H0z" fill={color} />
    </svg>
  );
}

/** Lo que pasa detrás de la tarjeta: cielo, rayos, chispas y lluvia. */
export function CelebrationEffects({ nivel }: { nivel: Material }) {
  const diamante = nivel === "diamante";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {diamante && (
        <SunsetBackground viewBox="500 0 620 584" className="absolute inset-0 size-full" />
      )}
      {(diamante || nivel === "oro") && (
        // Crecen con la pantalla para que nunca se vea dónde terminan.
        <div className="absolute top-1/2 left-1/2 size-[max(1000px,150vmax)] -translate-1/2">
          <svg viewBox="-100 -100 200 200" className="cl cl-rays size-full">
            <path d={RAYOS_DE_LUZ} fill={diamante ? "rgb(255 227 176 / 0.2)" : "#5A4DA6"} />
          </svg>
        </div>
      )}
      <div className="absolute top-1/2 left-1/2">
        {CHISPAS[nivel].map(([angulo, distancia, espera, lado, color, forma]) => (
          <span
            key={angulo}
            className="absolute top-0 left-0"
            style={{ transform: `rotate(${angulo}deg)` }}
          >
            <span
              className="cl cl-out block"
              style={{
                transform: `translateX(${distancia}px) rotate(${-angulo}deg)`,
                animationDelay: `${espera}s`,
              }}
            >
              <Pixel lado={lado} color={color} forma={forma} />
            </span>
          </span>
        ))}
      </div>
      {diamante &&
        LLUVIA.map(([left, top, espera, lado, color, forma]) => (
          <span
            key={left}
            className="cl cl-rain absolute"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${espera}s` }}
          >
            <Pixel lado={lado} color={color} forma={forma} />
          </span>
        ))}
    </div>
  );
}
