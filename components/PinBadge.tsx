import { useId } from "react";
import {
  CORONA,
  CORTES,
  FORMAS,
  ICONOS,
  NIVELES,
  RAYOS,
  REFLEJOS,
} from "@/lib/pines";
import type { Categoria, Icono, Material } from "@/lib/tipos";

interface Props {
  /** La forma del pin depende de la categoría. */
  forma: Categoria;
  material: Material;
  icono: Icono;
  /** Lado del cuerpo; rayos, corona y estrellas se salen de él. */
  tamano: number | string;
  /** Sin etiqueta, el pin es decorativo. */
  etiqueta?: string;
  /** No van en el tamaño mini ni en los especiales, que no tienen niveles. */
  estrellas?: boolean;
  /** Silueta de un pin que aún no se gana. */
  porGanar?: boolean;
  /** Contorno blanco tipo sticker, para fondos oscuros. */
  sobreOscuro?: boolean;
  /** Entrada de la celebración: salta el pin y luego cada estrella. */
  animado?: boolean;
  className?: string;
}

const INK = "#2B2350";
const TRAZO = { strokeLinejoin: "round", strokeLinecap: "round" } as const;
const desdeElCentro = (escala: number) =>
  `translate(40 40) scale(${escala}) translate(-40 -40)`;

export function PinBadge({
  forma,
  material,
  icono,
  tamano,
  etiqueta,
  estrellas = true,
  porGanar = false,
  sobreOscuro = false,
  animado = false,
  className = "",
}: Props) {
  const franjas = `pin-${useId().replace(/[^\w-]/g, "")}`;
  const d = FORMAS[forma];
  const n = NIVELES[material];
  const cara = `url(#${franjas})`;

  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 80 80"
      role={etiqueta ? "img" : undefined}
      aria-label={etiqueta}
      aria-hidden={etiqueta ? undefined : true}
      className={`block flex-none overflow-visible ${sobreOscuro ? "contorno-sticker" : ""} ${className}`}
    >
      {porGanar ? (
        <g fill="#F5F0FC" strokeLinejoin="round">
          {n.rayos && <path d={RAYOS} stroke="#CFC7E4" strokeWidth="2" />}
          <path d={d} stroke="#A79DC9" strokeWidth="3" strokeDasharray="6 5" />
          <path d={ICONOS[icono]} fill="none" stroke="#B9AFD8" strokeWidth="3" strokeLinecap="round" />
          {n.corona && <path d={CORONA} stroke="#A79DC9" strokeWidth="2.5" />}
        </g>
      ) : (
        <>
          <defs>
            <linearGradient id={franjas} x1="0" y1="0" x2="1" y2="1">
              {/* Dos stops por corte, para que las franjas no se difuminen. */}
              {n.franjas.flatMap((color, i) => [
                <stop key={`${i}a`} offset={CORTES[i]} stopColor={color} />,
                <stop key={`${i}b`} offset={CORTES[i + 1]} stopColor={color} />,
              ])}
            </linearGradient>
          </defs>
          <g className={animado ? "cl cl-pop" : undefined}>
            {n.rayos && (
              <>
                <path d={RAYOS} fill={INK} transform="translate(2 3)" />
                <path d={RAYOS} fill={cara} stroke={INK} strokeWidth="2.5" {...TRAZO} />
              </>
            )}
            <path d={d} fill={INK} transform="translate(3 4)" />
            <path d={d} fill={n.aro} />
            <path d={d} fill={cara} transform={desdeElCentro(0.78)} />
            {n.bordeBlanco && (
              <path
                d={d}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinejoin="round"
                transform={desdeElCentro(0.9)}
              />
            )}
            {/* Después del borde blanco, para que no lo tape. */}
            <path d={d} fill="none" stroke={INK} strokeWidth="3" {...TRAZO} />
            <path
              d={REFLEJOS[forma]}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.75"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d={ICONOS[icono]} fill="none" stroke={INK} strokeWidth="3" {...TRAZO} />
            {n.corona && <Corona />}
          </g>
          {estrellas &&
            n.estrellas.map((estrella, i) => (
              <path
                key={estrella}
                d={estrella}
                fill={n.colorEstrellas}
                stroke={INK}
                strokeWidth="2.5"
                {...TRAZO}
                className={animado ? "cl cl-star" : undefined}
                style={
                  animado
                    ? { animationDelay: `${1 + i * 0.22}s` }
                    : undefined
                }
              />
            ))}
        </>
      )}
    </svg>
  );
}

/** También la lleva Nubi en la celebración del diamante. */
export function Corona() {
  return (
    <>
      <path d={CORONA} fill="#FFD04A" stroke={INK} strokeWidth="3" {...TRAZO} />
      <circle cx="40" cy="-1" r="3" fill="#E8693F" stroke={INK} strokeWidth="2" />
    </>
  );
}
