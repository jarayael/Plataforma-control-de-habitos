import { mensajeProgreso, porcentaje } from "@/lib/mensajes";

const PERIMETRO = 2 * Math.PI * 36;

export function ProgressCard({ hechos, total }: { hechos: number; total: number }) {
  const pct = porcentaje(hechos, total);
  return (
    <section
      aria-labelledby="progreso"
      className="flex items-center gap-[18px] rounded-[20px] border-[1.5px] border-lilac-200 bg-lilac-50 p-5"
    >
      <svg
        width="92"
        height="92"
        viewBox="0 0 92 92"
        role="img"
        aria-label={`${pct} por ciento del día completado`}
        className="flex-none"
      >
        <circle cx="46" cy="46" r="36" fill="none" stroke="#E2DAF0" strokeWidth="10" />
        {pct > 0 && (
          <circle
            cx="46"
            cy="46"
            r="36"
            fill="none"
            stroke="#E8693F"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${(PERIMETRO * pct) / 100} ${PERIMETRO}`}
            transform="rotate(-90 46 46)"
            className="motion-safe:transition-[stroke-dasharray] motion-safe:duration-300"
          />
        )}
        <text x="46" y="54" textAnchor="middle" fontSize="26" fill="#2B2350" className="font-serif">
          {pct}%
        </text>
      </svg>
      <div className="flex flex-col gap-1">
        <h2 id="progreso" className="font-serif text-[28px] leading-none">
          Tu progreso
        </h2>
        <span aria-live="polite" className="text-[14px] leading-[1.4] text-ink-soft">
          {mensajeProgreso(hechos, total)}
        </span>
        <span className="font-pixel text-[12px] text-coral-dark">COMBO x{hechos}</span>
      </div>
    </section>
  );
}
