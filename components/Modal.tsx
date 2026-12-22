"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

interface Props {
  /** id del título, para lectores de pantalla. */
  titulo: string;
  onCerrar: () => void;
  className?: string;
  children: ReactNode;
}

/** Forma base de los botones de los modales. */
export const PILDORA =
  "inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-semibold";

/** Título con el botón de cerrar. `id` va en el `titulo` del Modal. */
export function CabeceraModal({
  id,
  onCerrar,
  children,
}: {
  id: string;
  onCerrar: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 id={id} className="min-w-0 font-serif text-[40px] leading-none wrap-anywhere">
        {children}
      </h2>
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onCerrar}
        className="flex size-11 flex-none items-center justify-center rounded-full border-2 border-ink bg-white text-[22px] leading-none"
      >
        ×
      </button>
    </div>
  );
}

/** <dialog> nativo: trae foco atrapado, Escape y devolución del foco. */
export function Modal({ titulo, onCerrar, className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: al cerrar, close() corre antes de quitar el nodo y devuelve el foco.
  useLayoutEffect(() => {
    const dialogo = ref.current;
    dialogo?.showModal();
    // React no escribe el atributo autofocus, así que showModal no lo ve.
    dialogo?.querySelector<HTMLElement>("[data-foco]")?.focus();
    return () => dialogo?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titulo}
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      onMouseDown={(e) => {
        // El contenido cubre el diálogo: un clic directo en él es en el fondo.
        if (e.target === e.currentTarget) onCerrar();
      }}
      className="m-auto w-full max-w-[504px] overflow-visible bg-transparent p-3 text-ink backdrop:bg-ink/60"
    >
      <div
        className={`max-h-[calc(100dvh-40px)] overflow-y-auto rounded-[28px] border-2 border-ink bg-card p-[clamp(20px,5vw,32px)] shadow-solid ${className}`}
      >
        {children}
      </div>
    </dialog>
  );
}
