"use client";

import { useState } from "react";
import { useHabits } from "@/hooks/useHabits";
import { animoNubi } from "@/lib/mensajes";
import type { Pin } from "@/lib/tipos";
import { DailyNote } from "./DailyNote";
import { DailyPinCard } from "./DailyPinCard";
import { Greeting } from "./Greeting";
import { HabitModal } from "./HabitModal";
import { Header } from "./Header";
import { Heatmap } from "./Heatmap";
import { PinModal } from "./PinModal";
import { ProgressCard } from "./ProgressCard";
import { RecentPins } from "./RecentPins";
import { SunsetBackground } from "./SunsetBackground";
import { TodayPanel } from "./TodayPanel";

const ANCHO = "mx-auto w-full max-w-[1140px] px-[clamp(12px,3vw,32px)]";

export function TodayScreen() {
  const { vista, alternar, abrirCajita, agregar, eliminar, escribirNota } = useHabits();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [pinGanado, setPinGanado] = useState<Pin | null>(null);

  const inicial = vista?.prefs.nombre.charAt(0).toUpperCase() ?? "";

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SunsetBackground />
      <div className="relative flex flex-col">
        <Header inicial={inicial} />
        {vista && (
          <main>
            <Greeting
              hoy={vista.hoy}
              hora={vista.hora}
              nombre={vista.prefs.nombre}
              hechos={vista.hechos}
              total={vista.total}
            />
            <div className={ANCHO}>
              <TodayPanel
                habitos={vista.habitos}
                hechos={vista.hechos}
                prefs={vista.prefs}
                onAlternar={(id) => setPinGanado(alternar(id))}
                onNuevo={() => setModalAbierto(true)}
              >
                <ProgressCard hechos={vista.hechos} total={vista.total} />
                <DailyPinCard
                  hechos={vista.hechos}
                  total={vista.total}
                  abierta={vista.cajitaAbierta}
                  prefs={vista.prefs}
                  onAbrir={() => setPinGanado(abrirCajita())}
                />
                <DailyNote
                  texto={vista.nota}
                  inicial={inicial}
                  mood={animoNubi(vista.hechos, vista.total)}
                  prefs={vista.prefs}
                  onEscribir={escribirNota}
                />
              </TodayPanel>
            </div>
            <div className={`${ANCHO} flex flex-wrap gap-7 pt-14 pb-[72px]`}>
              <RecentPins pines={vista.recientes} />
              <Heatmap celdas={vista.celdas} prefs={vista.prefs} />
            </div>
          </main>
        )}
      </div>
      {vista && modalAbierto && (
        <HabitModal
          habitos={vista.habitos}
          onAgregar={agregar}
          onEliminar={eliminar}
          onCerrar={() => setModalAbierto(false)}
        />
      )}
      {pinGanado && <PinModal pin={pinGanado} onCerrar={() => setPinGanado(null)} />}
    </div>
  );
}
