"use client";

import { useState } from "react";
import { useHabits } from "@/hooks/useHabits";
import { animoNubi } from "@/lib/mensajes";
import type { Pin } from "@/lib/tipos";
import { ANCHO } from "./AppShell";
import { Celebration } from "./Celebration";
import { DailyNote } from "./DailyNote";
import { DailyPinCard } from "./DailyPinCard";
import { Greeting } from "./Greeting";
import { HabitModal } from "./HabitModal";
import { Heatmap } from "./Heatmap";
import { ProgressCard } from "./ProgressCard";
import { RecentPins } from "./RecentPins";
import { TodayPanel } from "./TodayPanel";
import { WeekModal } from "./WeekModal";

export function TodayScreen() {
  const {
    vista,
    alternar,
    abrirCajita,
    agregar,
    eliminar,
    escribirNota,
    alternarPin,
    estadoDePin,
  } = useHabits();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [corrigiendo, setCorrigiendo] = useState<string | null>(null);
  /** Una corrección puede entregar varios pines: se muestran de a uno. */
  const [pinesGanados, setPinesGanados] = useState<Pin[]>([]);
  if (!vista) return null;
  const habitoACorregir = vista.habitos.find((h) => h.id === corrigiendo);

  return (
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
            inicial={vista.inicial}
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
      {modalAbierto && (
        <HabitModal
          habitos={vista.habitos}
          onAgregar={agregar}
          onEliminar={eliminar}
          onCerrar={() => setModalAbierto(false)}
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
        <Celebration
          key={pinesGanados[0].id}
          pin={pinesGanados[0]}
          estado={estadoDePin(pinesGanados[0])}
          prefs={vista.prefs}
          onPrender={alternarPin}
          onCerrar={() => setPinesGanados((pines) => pines.slice(1))}
        />
      )}
    </main>
  );
}
