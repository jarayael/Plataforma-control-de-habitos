import type { Coleccion, Fila } from "@/lib/coleccion";
import { CATEGORIAS } from "@/lib/pines";
import { HITOS } from "@/lib/racha";
import { PinSlot } from "./PinSlot";

interface Props {
  coleccion: Coleccion;
  onAlternar: (pinId: string) => void;
}

function estadoDe({ racha }: Fila): string {
  if (racha === null) return "hábito eliminado";
  if (racha === 0) return "sin racha todavía";
  return `racha de ${racha} ${racha === 1 ? "día" : "días"}`;
}

export function Collection({ coleccion, onAlternar }: Props) {
  return (
    <section
      aria-labelledby="coleccion"
      className="flex min-w-0 flex-[1.3_1_460px] flex-col gap-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="coleccion" className="font-serif text-[46px] leading-none">
          Colección
        </h2>
        <span className="text-[14px] text-ink-soft">
          {coleccion.ganados} de {coleccion.total} pines ganados
        </span>
      </div>
      {coleccion.filas.length === 0 ? (
        <p className="border-t-[1.5px] border-lilac-100 py-8 text-center text-[15px] text-ink-soft">
          Agrega un hábito en Hoy y aquí verás los pines que puedes ganar.
        </p>
      ) : (
        <ul className="flex flex-col">
          {coleccion.filas.map((fila) => (
            <li
              key={fila.id}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t-[1.5px] border-lilac-100 px-1 py-3"
            >
              <div className="flex min-w-0 flex-[1_1_170px] flex-col gap-0.5 wrap-anywhere">
                <h3 className="text-[16px] leading-[1.3] font-semibold">{fila.nombre}</h3>
                <span className="text-[13px] text-ink-soft">
                  {CATEGORIAS[fila.categoria].nombre} · {estadoDe(fila)}
                </span>
              </div>
              <div className="grid flex-[0_1_308px] grid-cols-4 gap-1.5">
                {fila.casillas.map((c) => (
                  <div
                    key={c.clave}
                    // Un hábito eliminado puede no tener los 4: cada uno en su columna.
                    style={{ gridColumn: HITOS.indexOf(c.hito!) + 1 }}
                    className="flex flex-col items-center gap-[5px]"
                  >
                    <PinSlot casilla={c} tamano={50} onAlternar={onAlternar} />
                    <span
                      aria-hidden="true"
                      className="font-pixel text-[11px] whitespace-nowrap text-ink-muted"
                    >
                      {c.hito} DÍAS{c.veces > 1 && ` ×${c.veces}`}
                    </span>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
