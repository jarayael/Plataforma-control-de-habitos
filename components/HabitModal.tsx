"use client";

import { useState, type FormEvent } from "react";
import type { NuevoHabito } from "@/lib/datos";
import { CATEGORIAS } from "@/lib/pines";
import type { Categoria, Habito } from "@/lib/tipos";
import { Modal } from "./Modal";

interface Props {
  habitos: Habito[];
  onAgregar: (nuevo: NuevoHabito) => void;
  onEliminar: (id: string) => void;
  onCerrar: () => void;
}

const CAMPO =
  "min-h-11 w-full rounded-[14px] border-2 border-lilac-200 bg-white px-3.5 text-[16px] placeholder:text-ink-soft focus:border-lavender";
const PILDORA =
  "inline-flex min-h-11 items-center rounded-full px-4 text-[14px] font-semibold";

export function HabitModal({ habitos, onAgregar, onEliminar, onCerrar }: Props) {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("salud");
  const [horario, setHorario] = useState("");
  const [porEliminar, setPorEliminar] = useState<string | null>(null);

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return;
    onAgregar({ nombre, categoria, horario });
    onCerrar();
  }

  return (
    <Modal titulo="nuevo-habito" onCerrar={onCerrar}>
      <div className="flex items-center justify-between gap-4">
        <h2 id="nuevo-habito" className="font-serif text-[40px] leading-none">
          Nuevo hábito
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

      <form onSubmit={enviar} className="mt-5 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-[14px] font-semibold">
          Nombre
          <input
            data-foco
            required
            maxLength={60}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej.: Estirar 10 minutos"
            className={`${CAMPO} font-normal`}
          />
        </label>
        <fieldset>
          <legend className="mb-1.5 text-[14px] font-semibold">Categoría</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CATEGORIAS) as Categoria[]).map((c) => (
              <label
                key={c}
                className={`${PILDORA} cursor-pointer border-2 border-transparent has-checked:border-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-coral ${CATEGORIAS[c].fondo}`}
              >
                <input
                  type="radio"
                  name="categoria"
                  value={c}
                  checked={categoria === c}
                  onChange={() => setCategoria(c)}
                  className="sr-only"
                />
                {CATEGORIAS[c].nombre}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex flex-col gap-1.5 text-[14px] font-semibold">
          <span>
            Horario <span className="font-normal text-ink-soft">(opcional)</span>
          </span>
          <input
            maxLength={40}
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
            placeholder="Ej.: Antes de dormir"
            className={`${CAMPO} font-normal`}
          />
        </label>
        <button
          type="submit"
          className={`${PILDORA} self-start bg-ink px-5 text-white shadow-solid-sm-coral`}
        >
          Agregar hábito
        </button>
      </form>

      {habitos.length > 0 && (
        <section aria-labelledby="tus-habitos" className="mt-7">
          <h3
            id="tus-habitos"
            className="mb-2 font-pixel text-[12px] tracking-[0.1em] text-ink-soft"
          >
            TUS HÁBITOS
          </h3>
          <ul>
            {habitos.map((h) => (
              <li
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-x-3 border-t-[1.5px] border-lilac-100 py-1.5"
              >
                <span className="min-w-0 flex-[1_1_160px] text-[15px] wrap-anywhere">
                  {h.nombre}
                </span>
                {porEliminar === h.id ? (
                  <span className="flex gap-2">
                    <button
                      type="button"
                      autoFocus
                      onClick={() => setPorEliminar(null)}
                      className={`${PILDORA} border-2 border-ink bg-white`}
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      aria-label={`Sí, eliminar ${h.nombre} y su racha`}
                      onClick={() => onEliminar(h.id)}
                      className={`${PILDORA} bg-coral-dark text-white`}
                    >
                      Sí, eliminar
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    aria-label={`Eliminar ${h.nombre}`}
                    onClick={() => setPorEliminar(h.id)}
                    className={`${PILDORA} text-coral-dark`}
                  >
                    Eliminar
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[13px] text-ink-soft">
            Al eliminar un hábito se borra su racha. Los pines que ganaste se quedan contigo.
          </p>
        </section>
      )}
    </Modal>
  );
}
