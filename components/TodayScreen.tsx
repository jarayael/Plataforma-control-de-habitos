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
import { SettingsModal } from "./SettingsModal";
import { SunsetBackground } from "./SunsetBackground";
import { TodayPanel } from "./TodayPanel";
import { WeekModal } from "./WeekModal";

const ANCHO = "mx-auto w-full max-w-[1140px] px-[clamp(12px,3vw,32px)]";

export function TodayScreen() {
  const {
    vista,
    alternar,
    abrirCajita,
    agregar,
    eliminar,
    escribirNota,
    exportar,
    importar,
    empezarDeCero,
  } = useHabits();
  const [ajustesAbiertos, setAjustesAbiertos] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [corrigiendo, setCorrigiendo] = useState<string | null>(null);
  /** Una corrección puede entregar varios pines: se muestran de a uno. */
  const [pinesGanados, setPinesGanados] = useState<Pin[]>([]);
  const habitoACorregir = vista?.habitos.find((h) => h.id === corrigiendo);

  const inicial = vista?.prefs.nombre.charAt(0).toUpperCase() ?? "";

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SunsetBackground />
      <div className="relative flex flex-col">
        <Header inicial={inicial} onAjustes={() => setAjustesAbiertos(true)} />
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
                onAlternar={(id) => setPinesGanados(alternar(id))}
                onCorregir={setCorrigiendo}
                onNuevo={() => setModalAbierto(true)}
              >
                <ProgressCard hechos={vista.hechos} total={vista.total} />
                <DailyPinCard
                  hechos={vista.hechos}
                  total={vista.total}
                  abierta={vista.cajitaAbierta}
                  prefs={vista.prefs}
                  onAbrir={() => setPinesGanados(abrirCajita())}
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
      {vista && ajustesAbiertos && (
        <SettingsModal
          onExportar={exportar}
          onImportar={importar}
          onEmpezarDeCero={empezarDeCero}
          onCerrar={() => setAjustesAbiertos(false)}
        />
      )}
      {habitoACorregir && (
        <WeekModal
          habito={habitoACorregir}
          onAlternar={(fecha) => setPinesGanados(alternar(habitoACorregir.id, fecha))}
          onCerrar={() => setCorrigiendo(null)}
        />
      )}
      {pinesGanados.length > 0 && (
        <PinModal
          key={pinesGanados[0].id}
          pin={pinesGanados[0]}
          onCerrar={() => setPinesGanados((pines) => pines.slice(1))}
        />
      )}
    </div>
  );
}
