"use client";

import { useHabits } from "@/hooks/useHabits";
import { ESPACIOS } from "@/lib/chaqueta";
import { animoChaqueta, fraseChaqueta } from "@/lib/mensajes";
import { ANCHO, PANEL } from "./AppShell";
import { Collection } from "./Collection";
import { Jacket } from "./Jacket";
import { NextPins } from "./NextPins";
import { PageHeading } from "./PageHeading";
import { PeekingNubi } from "./PeekingNubi";
import { SpecialPins } from "./SpecialPins";

export function PinsScreen() {
  const { vista, alternarPin, cambiarChaqueta } = useHabits();
  if (!vista) return null;

  const { coleccion, chaqueta, prefs } = vista;
  const puestos = chaqueta.puestos.filter(Boolean).length;
  const mood = animoChaqueta(puestos, ESPACIOS);

  return (
    <main>
      <PageHeading
        etiqueta="Tu colección"
        texto="Cada uno cuenta una racha. Prende tus favoritos en la chaqueta."
        className="pb-[84px] [&_p]:max-w-[600px]"
      >
        Mis <em>pines.</em>
      </PageHeading>
      <div className={ANCHO}>
        <div className={`${PANEL} gap-9`}>
          <PeekingNubi mood={mood} frase={fraseChaqueta(puestos, ESPACIOS)} prefs={prefs} />
          <Jacket chaqueta={chaqueta} onQuitar={alternarPin} onCambiar={cambiarChaqueta} />
          <Collection coleccion={coleccion} onAlternar={alternarPin} />
        </div>
      </div>
      <div className={`${ANCHO} flex flex-wrap gap-7 pt-12 pb-[72px]`}>
        <NextPins cercanos={vista.cercanos} />
        <SpecialPins
          especiales={coleccion.especiales}
          mood={mood}
          prefs={prefs}
          onAlternar={alternarPin}
        />
      </div>
    </main>
  );
}
