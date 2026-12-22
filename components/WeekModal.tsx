import type { HabitoDeHoy } from "@/hooks/useHabits";
import { diaCorto, fechaLarga } from "@/lib/fechas";
import type { Fecha } from "@/lib/tipos";
import { CabeceraModal, Modal } from "./Modal";
import { colorDia } from "./WeekPips";

interface Props {
  habito: HabitoDeHoy;
  onAlternar: (fecha: Fecha) => void;
  onCerrar: () => void;
}

/** Los cuadritos de la semana en grande, para marcar o desmarcar cada día. */
export function WeekModal({ habito, onAlternar, onCerrar }: Props) {
  const ultimo = habito.semana.length - 1;
  return (
    <Modal titulo="corregir-dias" onCerrar={onCerrar}>
      <CabeceraModal id="corregir-dias" onCerrar={onCerrar}>
        {habito.nombre}
      </CabeceraModal>
      <p className="mt-3 text-[15px] leading-normal text-ink-soft">
        Toca un día para marcarlo o desmarcarlo.
      </p>
      <div className="mt-4 grid grid-cols-7">
        {habito.semana.map(({ fecha, hecho }, i) => {
          const esHoy = i === ultimo;
          return (
            <button
              key={fecha}
              type="button"
              data-foco={i === 0 || undefined}
              aria-pressed={hecho}
              aria-label={`${fechaLarga(fecha)}${esHoy ? ", hoy" : ""}`}
              onClick={() => onAlternar(fecha)}
              className="flex min-h-[84px] flex-col items-center justify-center gap-1.5 rounded-[10px] text-[13px] text-ink-soft hover:bg-lilac-50"
            >
              <span>{esHoy ? "hoy" : diaCorto(fecha)}</span>
              <span
                className={`size-7 border-2 border-ink transition-colors ${colorDia(hecho, esHoy)}`}
              />
              <span className="font-semibold text-ink">{Number(fecha.slice(-2))}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 font-pixel text-[12px] text-coral-dark uppercase">
        Racha: {habito.racha} {habito.racha === 1 ? "día" : "días"}
      </p>
    </Modal>
  );
}
