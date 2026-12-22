import { EnlacePronto } from "./EnlacePronto";

const ENLACE =
  "inline-flex min-h-11 items-center rounded-full px-[18px] text-[14px]";

interface Props {
  inicial: string;
  onAjustes: () => void;
}

export function Header({ inicial, onAjustes }: Props) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-[clamp(16px,4vw,48px)] py-[22px]">
      <div className="font-serif text-[34px] leading-none text-white">
        pinbox<span className="text-peach">.</span>
      </div>
      <nav
        aria-label="Principal"
        className="flex flex-wrap gap-1 rounded-full border border-white/30 bg-white/14 p-1"
      >
        <EnlacePronto
          aria-current="page"
          className={`${ENLACE} bg-white font-semibold text-ink`}
        >
          Hoy
        </EnlacePronto>
        {["Mis pines", "Estadísticas"].map((texto) => (
          <EnlacePronto key={texto} className={`${ENLACE} font-medium text-white`}>
            {texto}
          </EnlacePronto>
        ))}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onAjustes}
          className={`${ENLACE} font-medium text-white`}
        >
          Ajustes
        </button>
      </nav>
      <EnlacePronto
        aria-label="Tu perfil"
        className="flex size-11 items-center justify-center rounded-full border-2 border-white bg-peach font-serif text-[24px] text-ink"
      >
        {inicial}
      </EnlacePronto>
    </header>
  );
}
