import { FORMAS, ICONOS, MATERIALES } from "@/lib/pines";
import type { Categoria, Icono, Material } from "@/lib/tipos";

interface Props {
  /** La forma del pin depende de la categoría. */
  forma: Categoria;
  material: Material;
  icono: Icono;
  tamano: number;
  etiqueta: string;
}

export function PinBadge({ forma, material, icono, tamano, etiqueta }: Props) {
  const d = FORMAS[forma];
  const m = MATERIALES[material];
  // Como en la referencia: el mini pin va sin reflejo y con el ícono más grueso.
  const mini = tamano < 48;
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 80 80"
      role="img"
      aria-label={etiqueta}
      className="flex-none"
    >
      <path d={d} fill="#2B2350" transform="translate(3 4)" />
      <path d={d} fill={m.aro} stroke="#2B2350" strokeWidth="3" strokeLinejoin="round" />
      <path d={d} fill={m.cara} transform="translate(40 40) scale(0.78) translate(-40 -40)" />
      {!mini && (
        <path
          d="M24 30 Q28 22 36 19"
          stroke="#FFFFFF"
          strokeOpacity="0.75"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      )}
      <path
        d={ICONOS[icono]}
        fill="none"
        stroke={m.icono}
        strokeWidth={mini ? 3.5 : 3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
