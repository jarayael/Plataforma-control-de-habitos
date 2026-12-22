# Prompt para Claude Code

Copia los archivos de esta carpeta en tu repo (deben quedar en `docs/diseno/`) y pega esto en Claude Code:

---

Quiero implementar el diseño de mi web de hábitos "pinbox".

1. Lee `docs/diseno/DISENO.md` completo y usa `docs/diseno/referencia/hoy-atardecer.html` como referencia visual exacta. La fuente con toda la lógica, las formas de los pines y la mascota está en `docs/diseno/referencia/hoy-atardecer.dc.html`.
2. Crea el proyecto en la raíz del repo con Next.js (App Router) + TypeScript + Tailwind CSS.
3. Construye la pantalla "Hoy" en la ruta `/`:
   - usa los tokens de color, las fuentes y las sombras de la sección 3;
   - divide la UI en los componentes de la sección 9;
   - convierte los SVG de `docs/diseno/assets/` en un componente `<Nubi pose mood tono />`.
4. Guarda hábitos y registros en localStorage con el modelo de la sección 8 y carga los 6 hábitos de ejemplo la primera vez.
5. Implementa el comportamiento de la sección 7: toggle, racha, próximo pin, ánimo de Nubi y cajita.
6. La pantalla debe verse igual a la referencia a 1360px y apilarse bien a 390px.

Antes de escribir código, muéstrame el plan y la estructura de carpetas para aprobarlos.
