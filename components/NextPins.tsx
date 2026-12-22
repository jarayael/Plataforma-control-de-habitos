import { textoCercanos, type Cercano } from "@/lib/coleccion";
import { PinBadge } from "./PinBadge";

/** Los hábitos más cerca de su próximo pin. */
export function NextPins({ cercanos }: { cercanos: Cercano[] }) {
  const { titulo, texto } = textoCercanos(cercanos);
  return (
    <section
      aria-labelledby="proximos-pines"
      className="flex min-w-0 flex-[1.25_1_380px] flex-col gap-4 rounded-[24px] bg-ink px-7 py-[26px] text-white shadow-solid-coral"
    >
      <div className="flex flex-col gap-1">
        <h2 id="proximos-pines" className="font-serif text-[34px] leading-none">
          {titulo}
        </h2>
        <span className="text-[14px] text-on-ink">{texto}</span>
      </div>
      {cercanos.map((c) => (
        <div key={c.id} className="flex items-center gap-4">
          <PinBadge
            forma={c.categoria}
            material={c.material}
            icono={c.icono}
            tamano={54}
            sobreOscuro
            className="mx-1 my-1.5"
          />
          <div className="flex min-w-0 flex-auto flex-col gap-[7px]">
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
              <span className="min-w-0 text-[15px] font-semibold wrap-anywhere">{c.nombre}</span>
              <span aria-hidden="true" className="font-pixel text-[12px] text-peach">
                {c.racha}/{c.hito} DÍAS
              </span>
            </div>
            <div
              role="img"
              aria-label={`Llevas ${c.racha} de ${c.hito} días para el pin de ${c.material}`}
              className="flex gap-[3px]"
            >
              {Array.from({ length: c.hito }, (_, i) => (
                <span
                  key={i}
                  className={`h-2.5 flex-[1_1_0] ${i < c.racha ? "bg-coral" : "bg-segment-off"}`}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
