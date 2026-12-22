import type { ReactNode } from "react";

interface Props {
  etiqueta: string;
  /** Título; la parte en itálica va en <em>. */
  children: ReactNode;
  texto: string;
  /** Ancho del texto y espacio para que se asome Nubi, que cambian por pantalla. */
  className: string;
}

/** Saludo o título de la pantalla, sobre el cielo. */
export function PageHeading({ etiqueta, children, texto, className }: Props) {
  return (
    <section
      aria-labelledby="titulo"
      className={`flex flex-col items-center gap-3 px-[clamp(16px,4vw,48px)] pt-9 text-center text-white text-shadow-sky ${className}`}
    >
      <div className="font-pixel text-[12px] tracking-[0.14em] uppercase">{etiqueta}</div>
      <h1
        id="titulo"
        className="font-serif text-[clamp(48px,6.4vw,84px)] leading-none tracking-[-0.01em]"
      >
        {children}
      </h1>
      <p className="text-[18px] leading-normal">{texto}</p>
    </section>
  );
}
