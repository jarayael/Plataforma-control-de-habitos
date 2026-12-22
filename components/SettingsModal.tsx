"use client";

import { useState, type ChangeEvent, type ReactNode } from "react";
import { fechaLarga } from "@/lib/fechas";
import { leerRespaldo, type Respaldo } from "@/lib/respaldo";
import { CabeceraModal, Modal, PILDORA } from "./Modal";

interface Props {
  onExportar: () => void;
  /** Devuelven false si el navegador no pudo guardar. */
  onImportar: (respaldo: Respaldo) => boolean;
  onEmpezarDeCero: () => boolean;
  onCerrar: () => void;
}

const SECUNDARIO = `${PILDORA} border-2 border-ink bg-white`;
const NO_GUARDADO =
  "El navegador no pudo guardar los cambios. Tus datos siguen como estaban.";

function cantidad(n: number, uno: string, varios: string): string {
  return `${n} ${n === 1 ? uno : varios}`;
}

function Seccion({
  titulo,
  texto,
  children,
}: {
  titulo: string;
  texto: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col items-start gap-2.5 border-t-[1.5px] border-lilac-100 py-4">
      <div>
        <h3 className="text-[16px] font-semibold">{titulo}</h3>
        <p className="mt-0.5 text-[14px] leading-normal text-ink-soft">{texto}</p>
      </div>
      {children}
    </section>
  );
}

function Confirmar({
  pregunta,
  accion,
  onSi,
  onNo,
}: {
  pregunta: string;
  accion: string;
  onSi: () => void;
  onNo: () => void;
}) {
  return (
    <div
      role="group"
      aria-label="Confirmación"
      className="w-full rounded-[14px] border-[1.5px] border-lilac-200 bg-lilac-50 p-3.5"
    >
      <p role="alert" className="text-[14px] leading-normal">
        {pregunta}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" autoFocus onClick={onNo} className={SECUNDARIO}>
          Cancelar
        </button>
        <button
          type="button"
          onClick={onSi}
          className={`${PILDORA} bg-coral-dark text-white`}
        >
          {accion}
        </button>
      </div>
    </div>
  );
}

export function SettingsModal({ onExportar, onImportar, onEmpezarDeCero, onCerrar }: Props) {
  const [respaldo, setRespaldo] = useState<Respaldo | null>(null);
  const [borrando, setBorrando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function elegirArchivo(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const archivo = input.files?.[0];
    if (!archivo) return;
    setRespaldo(null);
    setBorrando(false);
    setError(null);
    try {
      const lectura = leerRespaldo(await archivo.text());
      if (lectura.ok) setRespaldo(lectura.respaldo);
      else setError(lectura.error);
    } catch {
      setError("No se pudo leer el archivo.");
    }
    // Permite volver a elegir el mismo archivo.
    input.value = "";
  }

  function terminar(guardado: boolean) {
    if (guardado) return onCerrar();
    setRespaldo(null);
    setBorrando(false);
    setError(NO_GUARDADO);
  }

  return (
    <Modal titulo="ajustes" onCerrar={onCerrar}>
      <CabeceraModal id="ajustes" onCerrar={onCerrar}>
        Ajustes
      </CabeceraModal>
      <p className="mt-3 mb-4 text-[15px] leading-normal text-ink-soft">
        Tus datos viven solo en este navegador. Guarda un respaldo de vez en cuando.
      </p>

      <Seccion
        titulo="Exportar mis datos"
        texto="Descarga un archivo con tus hábitos, rachas, pines y notas."
      >
        <button
          type="button"
          data-foco
          onClick={onExportar}
          className={`${PILDORA} bg-ink text-white shadow-solid-sm-coral`}
        >
          Exportar mis datos
        </button>
      </Seccion>

      <Seccion
        titulo="Importar respaldo"
        texto="Reemplaza lo que tienes ahora por lo guardado en un archivo."
      >
        {respaldo ? (
          <Confirmar
            pregunta={`Respaldo del ${fechaLarga(respaldo.exportadoEn)}: ${cantidad(respaldo.datos.habitos.length, "hábito", "hábitos")} y ${cantidad(respaldo.datos.pines.length, "pin", "pines")}. Se reemplazarán todos tus datos actuales. ¿Continuar?`}
            accion="Sí, reemplazar"
            onSi={() => terminar(onImportar(respaldo))}
            onNo={() => setRespaldo(null)}
          />
        ) : (
          <label
            className={`${SECUNDARIO} cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-coral`}
          >
            <input
              type="file"
              accept=".json,application/json"
              onChange={elegirArchivo}
              className="sr-only"
            />
            Importar respaldo
          </label>
        )}
        {error && (
          <p role="alert" className="text-[14px] font-semibold text-coral-dark">
            {error}
          </p>
        )}
      </Seccion>

      <Seccion
        titulo="Empezar de cero"
        texto="Borra los hábitos de ejemplo y todo lo demás para partir con los tuyos."
      >
        {borrando ? (
          <Confirmar
            pregunta="Se borrarán todos tus hábitos, rachas, pines y notas. No se puede deshacer, salvo que tengas un respaldo. ¿Continuar?"
            accion="Sí, borrar todo"
            onSi={() => terminar(onEmpezarDeCero())}
            onNo={() => setBorrando(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setRespaldo(null);
              setError(null);
              setBorrando(true);
            }}
            className={`${SECUNDARIO} text-coral-dark`}
          >
            Empezar de cero
          </button>
        )}
      </Seccion>
    </Modal>
  );
}
