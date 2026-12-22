import type { ComponentProps } from "react";

/** Enlace a una pantalla que aún no existe: se ve y se enfoca, pero no navega. */
export function EnlacePronto(props: Omit<ComponentProps<"a">, "href" | "onClick">) {
  return <a {...props} href="#" onClick={(e) => e.preventDefault()} />;
}
