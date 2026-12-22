"use client";

import { useState, type ReactNode } from "react";
import { useHabits } from "@/hooks/useHabits";
import { Header } from "./Header";
import { SettingsModal } from "./SettingsModal";
import { SunsetBackground } from "./SunsetBackground";

/** Columna central de todas las pantallas. */
export const ANCHO = "mx-auto w-full max-w-[1140px] px-[clamp(12px,3vw,32px)]";
/** Panel crema flotante; cada pantalla define la separación entre columnas. */
export const PANEL =
  "relative flex flex-wrap rounded-[28px] border-2 border-ink bg-card p-[clamp(20px,3vw,36px)] shadow-panel";

/** Lo común a todas las pantallas: cielo, encabezado y Ajustes. */
export function AppShell({ children }: { children: ReactNode }) {
  const { vista, exportar, importar, empezarDeCero } = useHabits();
  const [ajustesAbiertos, setAjustesAbiertos] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SunsetBackground className="absolute top-0 left-0 h-[760px] w-full" />
      <div className="relative flex flex-col">
        <Header
          inicial={vista?.inicial ?? ""}
          onAjustes={() => setAjustesAbiertos(true)}
        />
        {children}
      </div>
      {vista && ajustesAbiertos && (
        <SettingsModal
          onExportar={exportar}
          onImportar={importar}
          onEmpezarDeCero={empezarDeCero}
          onCerrar={() => setAjustesAbiertos(false)}
        />
      )}
    </div>
  );
}
