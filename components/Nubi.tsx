import { useId } from "react";
import { ICONOS } from "@/lib/pines";
import type { Animo, Tono } from "@/lib/tipos";

/** "patitas" son solo las patas, para el borde de una tarjeta. */
export type Pose = "asomada" | "patitas" | "cajita" | "nota" | "pin" | "durmiendo";

interface Props {
  pose: Pose;
  /** La pose "durmiendo" siempre tiene los ojos cerrados. */
  mood?: Animo;
  tono?: Tono;
  className?: string;
}

const INK = "#2B2350";

const TONOS: Record<
  Tono,
  { top: string; mid: string; bot: string; shade: string; blush: string; paw: string }
> = {
  atardecer: { top: "#B4A7F0", mid: "#DDA2D2", bot: "#FFC6A5", shade: "#EE9F86", blush: "#FF8F7A", paw: "#E3AACF" },
  durazno: { top: "#FFE2C2", mid: "#FFC39E", bot: "#F79A80", shade: "#E07E6A", blush: "#E8693F", paw: "#FFC39E" },
  lavanda: { top: "#D4CCF7", mid: "#B3A5EE", bot: "#9A86D6", shade: "#7F6CC6", blush: "#F2A0B8", paw: "#B3A5EE" },
};

/** El cuerpo es la unión de estos círculos (cx, cy, r) en 100×100. */
const CIRCULOS = [
  [50, 54, 30],
  [34, 35, 18],
  [52, 27, 19],
  [68, 37, 17],
  [77, 56, 16],
  [64, 74, 17],
  [37, 74, 17],
  [23, 56, 16],
] as const;

function Union({ contorno = false }: { contorno?: boolean }) {
  return CIRCULOS.map(([cx, cy, r]) => (
    <circle
      key={`${cx}-${cy}`}
      cx={cx}
      cy={cy}
      r={r}
      vectorEffect={contorno ? "non-scaling-stroke" : undefined}
    />
  ));
}

function Ojos({ mood }: { mood: Animo }) {
  if (mood === "feliz")
    return (
      <g fill="none" stroke={INK} strokeLinecap="round">
        <path d="M30 49 Q38.5 39 47 49 M53 49 Q61.5 39 70 49" strokeWidth="3.5" />
        <path d="M45 60 Q50 65.5 55 60" strokeWidth="3" />
      </g>
    );
  const { dx, y } = mood === "curioso" ? { dx: -1.5, y: 42 } : { dx: 0.5, y: 50 };
  return [38.5, 61.5].map((cx) => (
    <g key={cx}>
      <ellipse cx={cx} cy="46" rx="9.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
      <circle cx={cx + dx} cy={y} r="6.4" fill={INK} />
      <circle cx={cx + dx - 2.2} cy={y - 2.6} r="2.1" fill="#FFFFFF" />
    </g>
  ));
}

export function Nubi({ pose, mood = "normal", tono = "atardecer", className }: Props) {
  // Cada instancia necesita sus propios ids para gradiente y recortes.
  const id = useId().replace(/[^\w-]/g, "");
  const degradado = `nubi-g-${id}`;
  const recorte = `nubi-c-${id}`;
  const asomo = `nubi-p-${id}`;
  const c = TONOS[tono];
  const sobreOscuro = pose === "cajita";
  const borde = sobreOscuro ? "#FFFFFF" : INK;

  const defs = (
    <defs>
      <linearGradient id={degradado} gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="92">
        <stop offset="0" stopColor={c.top} />
        <stop offset="0.5" stopColor={c.mid} />
        <stop offset="1" stopColor={c.bot} />
      </linearGradient>
      <clipPath id={recorte}>
        <Union />
      </clipPath>
      {pose === "asomada" && (
        <clipPath id={asomo}>
          <rect width="100" height="62" />
        </clipPath>
      )}
    </defs>
  );

  const cuerpo = (
    <>
      {!sobreOscuro && (
        <g fill={INK} transform="translate(3 4)">
          <Union />
        </g>
      )}
      <g fill={borde} stroke={borde} strokeWidth="4">
        <Union contorno />
      </g>
      <g fill={c.shade}>
        <Union />
      </g>
      <g clipPath={`url(#${recorte})`}>
        <g fill={`url(#${degradado})`} transform="translate(0 -5)">
          <Union />
        </g>
      </g>
      <path
        d="M22.4 31.9 Q24.2 25.2 30.9 23.4"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="41" cy="18" r="2" fill="#FFFFFF" fillOpacity="0.85" />
      <ellipse cx="25" cy="59" rx="5" ry="3" fill={c.blush} opacity="0.55" />
      <ellipse cx="75" cy="59" rx="5" ry="3" fill={c.blush} opacity="0.55" />
      {pose !== "durmiendo" && <Ojos mood={mood} />}
    </>
  );

  const patita = (cx: number, cy: number, r = 6.5) => (
    <circle cx={cx} cy={cy} r={r} fill={c.paw} stroke={borde} strokeWidth="1.8" />
  );

  switch (pose) {
    case "asomada":
      return (
        <svg width="120" height="86" viewBox="0 0 100 72" aria-hidden="true" className={className}>
          {defs}
          <g clipPath={`url(#${asomo})`}>{cuerpo}</g>
          {patita(28, 63)}
          {patita(72, 63)}
        </svg>
      );
    case "patitas":
      return (
        <svg width="70" height="18" viewBox="0 0 70 18" aria-hidden="true" className={className}>
          <g fill={c.paw} stroke={INK} strokeWidth="2">
            <circle cx="9" cy="9" r="7.5" />
            <circle cx="61" cy="9" r="7.5" />
          </g>
        </svg>
      );
    case "cajita":
      return (
        <svg width="96" height="80" viewBox="0 0 120 100" aria-hidden="true" className={className}>
          {defs}
          <g transform="translate(14 -2) scale(0.92)">{cuerpo}</g>
          <g stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round">
            <path d="M30 60 H90 V72 H30 Z" fill="#F08A64" />
            <path d="M34 72 H86 V96 H34 Z" fill="#E8693F" />
          </g>
          <path d="M55 60 H65 V96 H55 Z" fill="#FFD9A0" stroke="#FFFFFF" strokeWidth="2" />
          {patita(36, 61)}
          {patita(84, 61)}
          <path d="M8 20h4v4H8zM106 30h4v4h-4zM14 46h3v3h-3z" fill="#FFE3B0" />
        </svg>
      );
    case "nota":
    case "pin":
      return (
        <svg
          width={pose === "pin" ? 104 : 80}
          height={pose === "pin" ? 111 : 85}
         
          viewBox="0 0 90 96"
          aria-hidden="true"
          className={className}
        >
          {defs}
          <g transform="translate(2 18) scale(0.72)">
            {cuerpo}
            <g transform="translate(68 74)">
              <circle r="7.5" fill="#D9A21B" stroke={INK} strokeWidth="1.8" />
              <circle r="5.5" fill="#F6CF55" />
              <path
                d="M0 -6 L1.53 -2.1 L5.71 -1.85 L2.47 0.8 L3.53 4.85 L0 2.6 L-3.53 4.85 L-2.47 0.8 L-5.71 -1.85 L-1.53 -2.1 Z"
                transform="scale(0.6)"
                fill="#FFFFFF"
              />
            </g>
          </g>
          {pose === "pin" ? (
            <g transform="translate(52 22) scale(0.46)" stroke={INK} strokeLinejoin="round">
              <circle cx="43" cy="44" r="30" fill={INK} stroke="none" />
              <circle cx="40" cy="40" r="30" fill="#D9A21B" strokeWidth="4" />
              <circle cx="40" cy="40" r="23" fill="#F6CF55" stroke="none" />
              <path d={ICONOS.estrella} fill="#FFFFFF" strokeWidth="3" />
            </g>
          ) : (
          <g transform="translate(70 56) rotate(28)">
            <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
              <path d="M-5 -26 H5 V14 H-5 Z" fill="#FFD35C" />
              <path d="M-5 14 H5 V22 H-5 Z" fill="#FF9FB0" />
              <path d="M-5 -26 L0 -36 L5 -26 Z" fill="#F3D9B1" />
            </g>
            <path d="M-1.6 -32.8 L0 -36 L1.6 -32.8 Z" fill={INK} />
          </g>
          )}
          {patita(67, 61, 6)}
        </svg>
      );
    case "durmiendo":
      return (
        <svg width="140" height="64" viewBox="0 0 140 64" aria-hidden="true" className={className}>
          {defs}
          <g transform="translate(31 12) scale(0.66 0.55)">{cuerpo}</g>
          <path
            d="M51 37 Q56.4 41.5 61.8 37 M66.2 37 Q71.6 41.5 77 37"
            fill="none"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <g className="font-pixel" fill="#6B6390">
            <text x="98" y="22" fontSize="14">Z</text>
            <text x="112" y="12" fontSize="10">z</text>
          </g>
        </svg>
      );
  }
}
