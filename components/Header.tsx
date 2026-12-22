import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnlacePronto } from "./EnlacePronto";

const ENLACE =
  "inline-flex min-h-11 items-center justify-center rounded-full px-[18px] text-[14px] whitespace-nowrap max-[600px]:flex-auto max-[600px]:px-2 max-[600px]:text-[13px]";

const PESTANAS = [
  { texto: "Hoy", ruta: "/" },
  { texto: "Mis pines", ruta: "/mis-pines" },
];

interface Props {
  inicial: string;
  onAjustes: () => void;
}

export function Header({ inicial, onAjustes }: Props) {
  const rutaActual = usePathname();
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-[clamp(16px,4vw,48px)] py-[22px]">
      <div className="font-serif text-[34px] leading-none text-white">
        pinbox<span className="text-peach">.</span>
      </div>
      <nav
        aria-label="Principal"
        className="flex gap-1 rounded-full border border-white/30 bg-white/14 p-1 max-[600px]:order-last max-[600px]:w-full"
      >
        {PESTANAS.map(({ texto, ruta }) => {
          const activa = ruta === rutaActual;
          return (
            <Link
              key={ruta}
              href={ruta}
              aria-current={activa ? "page" : undefined}
              className={`${ENLACE} ${activa ? "bg-white font-semibold text-ink" : "font-medium text-white"}`}
            >
              {texto}
            </Link>
          );
        })}
        <EnlacePronto className={`${ENLACE} font-medium text-white`}>
          Estadísticas
        </EnlacePronto>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onAjustes}
          className={`${ENLACE} font-medium text-white`}
        >
          Ajustes
        </button>
      </nav>
      <Link
        href="/mis-pines"
        aria-label="Tu perfil"
        className="flex size-11 items-center justify-center rounded-full border-2 border-white bg-peach font-serif text-[24px] text-ink"
      >
        {inicial}
      </Link>
    </header>
  );
}
