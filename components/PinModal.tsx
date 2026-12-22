import { MATERIALES } from "@/lib/pines";
import type { Pin } from "@/lib/tipos";
import { Modal } from "./Modal";
import { PinBadge } from "./PinBadge";

export function PinModal({ pin, onCerrar }: { pin: Pin; onCerrar: () => void }) {
  const material = MATERIALES[pin.material].nombre;
  return (
    <Modal
      titulo="pin-ganado"
      onCerrar={onCerrar}
      className="mx-auto flex max-w-[380px] flex-col items-center gap-3 text-center"
    >
      <span className="font-pixel text-[12px] tracking-[0.1em] text-coral-dark uppercase">
        Pin de {material}
      </span>
      <h2 id="pin-ganado" className="font-serif text-[40px] leading-none">
        ¡Ganaste un pin!
      </h2>
      <div className="my-2 -rotate-8">
        <PinBadge
          forma={pin.categoria}
          material={pin.material}
          icono={pin.icono}
          tamano={148}
          etiqueta={`Pin ${pin.nombre}, ${material}`}
        />
      </div>
      <p className="font-hand text-[28px] leading-none font-bold wrap-anywhere">{pin.nombre}</p>
      <p className="text-[15px] leading-normal text-ink-soft">
        {pin.hito
          ? `Llegaste a ${pin.hito} días seguidos. Ya está en tus pines recientes.`
          : "Completaste todos tus hábitos de hoy. Ya está en tus pines recientes."}
      </p>
      <button
        type="button"
        data-foco
        onClick={onCerrar}
        className="mt-2 inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-[14px] font-semibold text-white shadow-solid-sm-coral"
      >
        ¡Genial!
      </button>
    </Modal>
  );
}
