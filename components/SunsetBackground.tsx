import { useId } from "react";

interface Props {
  /** Encuadre del cielo; por omisión se ve completo. */
  viewBox?: string;
  className: string;
}

export function SunsetBackground({ viewBox = "0 0 1440 760", className }: Props) {
  // La celebración pinta un segundo cielo: los ids no pueden chocar.
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMin slice"
      className={className}
    >
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#33378F" />
          <stop offset="0.38" stopColor="#5F55B8" />
          <stop offset="0.58" stopColor="#B783B9" />
          <stop offset="0.74" stopColor="#F0AE8E" />
          <stop offset="0.88" stopColor="#F8D8A9" />
          <stop offset="1" stopColor="#FBF6EC" />
        </linearGradient>
        <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF6EC" stopOpacity="0" />
          <stop offset="1" stopColor="#FBF6EC" />
        </linearGradient>
        <filter id={`paint-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.035" numOctaves="3" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={`grain-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.9  0 0 0 0.3 -0.1" />
        </filter>
      </defs>
      <rect width="1440" height="760" fill={`url(#sky-${id})`} />
      <g fill="#FFFFFF" shapeRendering="crispEdges" opacity="0.9">
        <path d="M120 60h3v3h-3zM260 120h2v2h-2zM410 40h3v3h-3zM560 96h2v2h-2zM980 50h3v3h-3zM1120 110h2v2h-2zM1290 70h3v3h-3zM1380 140h2v2h-2zM760 30h2v2h-2zM860 150h2v2h-2zM200 180h2v2h-2zM1220 30h2v2h-2zM60 140h2v2h-2zM640 170h2v2h-2z" />
        <path d="M330 64h3v9h-3zM327 67h9v3h-9zM1180 160h3v9h-3zM1177 163h9v3h-9z" />
      </g>
      <circle cx="1060" cy="470" r="150" fill="#FFE3B0" opacity="0.35" />
      <circle cx="1060" cy="470" r="86" fill="#FFD9A0" filter={`url(#paint-${id})`} />
      <path
        d="M0 470 C160 420 300 440 460 470 C620 500 760 430 920 450 C1080 470 1240 420 1440 450 L1440 760 L0 760 Z"
        fill="#9A86D6"
        opacity="0.92"
        filter={`url(#paint-${id})`}
      />
      <path
        d="M0 540 C220 490 420 520 620 545 C820 570 980 505 1200 525 C1320 536 1400 525 1440 520 L1440 760 L0 760 Z"
        fill="#7563C4"
        filter={`url(#paint-${id})`}
      />
      <path
        d="M0 610 C260 580 520 600 780 596 C1040 592 1260 570 1440 590 L1440 760 L0 760 Z"
        fill="#5A4AA8"
        filter={`url(#paint-${id})`}
      />
      <rect y="560" width="1440" height="200" fill={`url(#fade-${id})`} />
      <rect width="1440" height="760" filter={`url(#grain-${id})`} />
    </svg>
  );
}
