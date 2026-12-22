# pinbox — Guía de diseño

Pantalla **Hoy** · estilo **Atardecer** · mascota **Nubi**

> Fuente de verdad visual: `referencia/hoy-atardecer.html` (vista estática, ábrela en el navegador) y `referencia/hoy-atardecer.dc.html` (fuente del canvas de diseño, con toda la lógica). Si algo de esta guía no calza con la referencia, manda la referencia.

---

## 1. Concepto

- **pinbox** es una web para registrar hábitos diarios.
- Cada hábito lleva una **racha** (días seguidos cumplidos). Al llegar a ciertos hitos de racha se gana un **pin** coleccionable:
  - 3 días → pin de **cartón**
  - 7 días → pin de **metal**
  - 14 días → pin de **esmalte**
  - 30 días → pin de **oro**
- Completar **todos** los hábitos del día abre una **cajita sorpresa** con un pin especial (por ejemplo, "Día perfecto").
- Los pines se coleccionan y se "prenden" en una **chaqueta** del perfil, con un máximo de 8 a la vista. Esa pantalla viene después.
- La mascota **Nubi** (nombre provisional) es una nube que reacciona a tu progreso del día.
- Estilo **Atardecer**: un cielo de atardecer pintado con cerros, un panel crema flotante con borde de tinta índigo y sombra sólida desplazada, titulares serif y toques arcade sutiles (etiquetas pixel, estrellas pixeladas, "INSERT COIN").

## 2. Archivos

| Archivo | Qué es |
|---|---|
| `referencia/hoy-atardecer.html` | Vista estática del diseño final (estado de ejemplo: 3 de 6 hábitos hechos). |
| `referencia/hoy-atardecer.dc.html` | Fuente del diseño. Sintaxis del canvas: `{{valor}}` es un valor calculado, `<sc-for list=… as=…>` es un bucle y `<sc-if value=…>` es un condicional. Toda la lógica está en `Component.renderVals()` al final del archivo: datos de ejemplo, formas de los pines (`S`), íconos (`I`), materiales (`M`), paletas de Nubi (`TONOS`) y ánimo de Nubi. |
| `assets/nubi-*.svg` | Las 4 poses de Nubi, con la paleta atardecer y el ánimo "normal". |

## 3. Tokens

### Colores

| Token | Hex | Uso |
|---|---|---|
| `ink` | `#2B2350` | Texto principal, bordes, sombras sólidas |
| `ink-soft` | `#6B6390` | Texto secundario |
| `ink-muted` | `#5E5684` | Etiquetas pixel ("21 DÍAS") |
| `paper` | `#FBF6EC` | Fondo de página |
| `card` | `#FFFDF9` | Panel y tarjetas |
| `lilac-50` | `#F5F0FC` | Tarjeta de progreso |
| `lilac-100` | `#ECE6F4` | Separadores de filas |
| `lilac-200` | `#E2DAF0` | Bordes suaves, pista del anillo |
| `lavender` | `#8E7CE0` | Días cumplidos (cuadritos de la semana) |
| `coral` | `#E8693F` | Acento: check hecho, anillo de progreso, sombra de botones, cuadrito de hoy |
| `coral-dark` | `#C2461D` | Texto de acento ("COMBO x3", firma) |
| `peach` | `#FFD9A0` | Acento sobre fondo oscuro (botón "Abrir cajita", punto del logo) |
| `row-done` | `#FFF4EC` | Fondo de una fila de hábito completada |

**Cielo (gradiente vertical, 760 px de alto):** `#33378F` 0% → `#5F55B8` 38% → `#B783B9` 58% → `#F0AE8E` 74% → `#F8D8A9` 88% → `#FBF6EC` 100%.
**Sol:** círculo `#FFD9A0` (r 86) con halo `#FFE3B0` al 35% (r 150).
**Cerros (atrás → adelante):** `#9A86D6` (92%), `#7563C4`, `#5A4AA8`. Se funden con `paper` hacia abajo.
**Heatmap (menos → más):** `#F1ECF7`, `#D6CCF2`, `#A795E6`, `#6E5CCB`.
**Categorías (círculo detrás del ícono):** Salud `#CFE6F7`, Mente `#DCD5F7`, Estudio `#FAD4C5`, Movimiento `#FBE7B5`, Descanso `#D3D8F2`.

> El texto blanco del saludo va sobre la parte oscura del cielo (arriba de ~45%), con `text-shadow: 0 1px 14px rgba(30,20,70,.35)` para asegurar el contraste.

### Tipografía (Google Fonts)

| Rol | Fuente | Tamaños |
|---|---|---|
| Títulos | **Instrument Serif** 400 (+ itálica para el nombre) | H1 `clamp(48px, 6.4vw, 84px)` / 1.0 · "Hoy" 46px · tarjetas 28–32px · "Pines recientes" 40px |
| UI y cuerpo | **Inter** 400–700 | 16px base · 13–14px secundario |
| Notas a mano | **Caveat** 600–700 | 22–30px (globo de Nubi, nota del día) |
| Etiquetas arcade | **Silkscreen** 400 | 12px, MAYÚSCULAS, `letter-spacing: .1em` |

### Formas y sombras

- **Panel "Hoy":** `border-radius: 28px`, `border: 2px solid ink`, `box-shadow: 8px 8px 0 #2B2350, 0 40px 80px -30px rgba(43,35,80,.55)`.
- **Tarjetas:** radio 20–24px y sombra sólida `6px 6px 0` en `ink` o en `coral` (la del Pin del día).
- **Botones píldora:** `border-radius: 999px`, `min-height: 44px`. El principal es `ink` con `box-shadow: 3px 3px 0 coral`.
- **Áreas táctiles:** siempre de 44px o más.
- **Textura pintada** de cerros y sol: `feTurbulence` (fractalNoise, `baseFrequency="0.01 0.035"`, 3 octavas) + `feDisplacementMap` (escala 16). **Grano:** `feTurbulence` 0.8 + `feColorMatrix` con un alfa de ~0.3.

## 4. Estructura de la pantalla Hoy

1. **Fondo:** un SVG absoluto arriba con cielo, estrellas pixel (cuadraditos blancos), sol, 3 capas de cerros y grano. Debajo, color `paper`.
2. **Header:** logo "pinbox." en Instrument Serif blanco, con el punto en durazno. La navegación es una píldora translúcida (`rgba(255,255,255,.14)` con borde al 30%); el link activo "Hoy" va en fondo blanco y texto ink, y los demás (Mis pines, Estadísticas, Ajustes) en blanco. Avatar: círculo durazno con la inicial.
3. **Saludo** centrado:
   - etiqueta pixel con la fecha ("SÁBADO 28 · NOVIEMBRE");
   - H1 "Buenas noches, *Joaquin.*";
   - subtítulo "Llevas 3 de 6 hábitos hoy. Uno a la vez, sin apuro.";
   - padding inferior de 76px, para que Nubi se asome.
4. **Panel "Hoy"** (`max-width: 1140px`, padding `clamp(20px, 3vw, 36px)`, dos columnas con `flex-wrap`):
   - **Principal** (`flex: 1.6 1 460px`):
     - Cabecera: título "Hoy", contador y botón "+ Nuevo hábito".
     - Lista de hábitos. Cada fila lleva un ícono de 46px en un círculo del color de su categoría, el nombre con "categoría · horario", 7 cuadritos de la semana (10px), "N DÍAS" en pixel, el mini pin del próximo hito (38px) y un botón check circular de 46px.
   - **Lateral** (`flex: 1 1 280px`):
     - **Tu progreso:** anillo de 92px (pista `lilac-200`, avance `coral`), mensaje y "COMBO xN".
     - **Pin del día:** tarjeta oscura `ink` con texto `#D9D3EE`, Nubi con la cajita y "Abrir cajita" (botón peach) al 100%. Si no se ha completado el día, muestra "3/6 · INSERT COIN".
     - **Nota del día:** papel blanco con renglones (`repeating-linear-gradient` cada 30px, línea `#EEE7F7`), rotado −1.2°, texto en Caveat 24/30 y firma "— J." en coral oscuro.
5. **Fila inferior:**
   - **Pines recientes:** 5 pines de 104px en abanico (left 0/18/36/54/72%, top 44/18/4/18/44px, rotación −16/−8/0/8/16°) y un botón "Ver mi chaqueta →".
   - **Últimas 12 semanas:** heatmap de 12×7 con celdas de 24px, gap de 6px y radio de 5px.
6. **Responsive:** todo usa `flex-wrap`. En móvil (390px) las columnas se apilan y el heatmap hace scroll horizontal.

### Estados de la fila de hábito

| | Pendiente | Hecho |
|---|---|---|
| Fondo de la fila | transparente | `#FFF4EC` |
| Botón check | blanco, check `#D6CCE8` | `coral`, check blanco |
| Cuadrito de hoy | blanco | `coral` |
| Días anteriores | `lavender` si se cumplió, `#F1ECF7` si no | (igual) |

## 5. Sistema de pines

- **Forma según categoría:** Salud = gota · Mente = círculo · Estudio = hexágono · Movimiento = estrella · Descanso = escudo. Los paths están en el objeto `S` de la referencia, en un viewBox de 80×80.
- **Ícono según hábito:** está en el objeto `I` (agua, leer, caminar, meditar, código, dormir, estrella, sol).
- **Material según hito** (aro / cara / color del ícono):
  - cartón `#CDB48A` / `#E3D1AE` / ink
  - metal `#9AA6B8` / `#DCE2EA` / ink
  - esmalte `#1E35A8` / `#2F4BD8` / blanco
  - oro `#D9A21B` / `#F6CF55` / ink
- **Cómo se dibuja un pin:**
  1. sombra sólida: la forma en ink, desplazada `translate(3 4)`;
  2. aro: la forma con el color del aro y un trazo ink de 3;
  3. cara: la forma con el color de la cara, escalada al 78% desde el centro;
  4. reflejo: el trazo blanco `M24 30 Q28 22 36 19` al 75%;
  5. ícono: con trazo de 3.
- **Pines especiales** (vienen en la cajita): "Día perfecto" (oro, estrella), "Madrugador" (metal, sol).
- **Más adelante:** los pines repetidos se convierten en fragmentos, y con 10 fragmentos se fabrica un pin.

## 6. Mascota: Nubi

- **Cuerpo:** la unión de 8 círculos en un viewBox de 100×100: `(50,54,30) (34,35,18) (52,27,19) (68,37,17) (77,56,16) (64,74,17) (37,74,17) (23,56,16)`.
- **Capas, en orden:**
  1. sombra sólida ink desplazada `(3,4)`;
  2. contorno: la unión con un trazo de 4 en `non-scaling-stroke`, para que se vean 2px. Es ink, salvo sobre fondo oscuro, donde va en blanco;
  3. sombra plana inferior: la unión en el color `shade`;
  4. relleno con degradado: la misma unión desplazada `-5` en y y recortada por la unión. Así queda una media luna de sombra abajo;
  5. reflejo: el trazo blanco `M22.4 31.9 Q24.2 25.2 30.9 23.4` más un punto blanco en `(41,18)`, igual que el reflejo de los pines;
  6. mejillas: elipses en `(25,59)` y `(75,59)`.
- **Paleta "atardecer"** (la elegida):
  - degradado `#B4A7F0` → `#DDA2D2` → `#FFC6A5`
  - shade `#EE9F86`
  - mejillas `#FF8F7A`
  - patitas `#E3AACF`
  - Las alternativas "durazno" y "lavanda" están en `TONOS`.
- **Ojos grandes:**
  - esclera: elipses blancas en `(38.5,46)` y `(61.5,46)`, de `rx 9.5` y `ry 12.5`, con borde ink de 1.2;
  - pupila: ink, r 6.4;
  - brillo: blanco, r 2.1.
- **Ánimo según el progreso del día:**

| Hábitos hechos | Ánimo | Ojos | Frase en el globo |
|---|---|---|---|
| 0 | curioso | pupilas arriba (y 42, x −1.5) | "¿empezamos?" |
| algunos | normal | pupilas abajo (y 50, x +0.5) | "¡te faltan N!" / "¡te falta 1!" |
| todos | feliz | ojos cerrados `^ ^` y sonrisa | "¡día perfecto!" |

- **Poses** (ver `assets/`):
  - `asomada`: sobre el borde superior del panel, con la cabeza recortada en el borde, las patitas encima y un globo de diálogo a la derecha. El globo va en Caveat 22, fondo blanco, borde ink, radio `14 14 14 4` y sombra `3px 3px 0`.
  - `cajita`: dentro de "Pin del día", abrazando la caja, con contorno blanco.
  - `nota`: en la esquina inferior izquierda de la nota, con un lápiz y un pin dorado.
  - `durmiendo`: aplastada sobre el borde del heatmap, con ojos cerrados y "Z z" en Silkscreen.
- Debe poder **ocultarse** (preferencia del usuario).

## 7. Comportamiento

- **Marcar o desmarcar un hábito** (toggle) actualiza:
  - el % y el anillo;
  - "COMBO xN";
  - los contadores;
  - el cuadrito de hoy;
  - la racha (+1 si hoy está hecho);
  - el mini pin del próximo hito;
  - el ánimo y la frase de Nubi;
  - el estado de la cajita.
- **Racha** = días consecutivos cumplidos hasta ayer, más hoy si ya está hecho.
- **Próximo hito** = el primer valor de `[3, 7, 14, 30]` mayor que la racha. Su material define el mini pin de la fila.
- **Cajita:** se activa solo cuando todos los hábitos del día están hechos.
- **Saludo según la hora:** "Buenos días" (5–12h), "Buenas tardes" (12–20h), "Buenas noches" (20–5h).
- **Mensajes de progreso:**
  - 0 hechos: "Empieza por el más fácil."
  - menos de la mitad: "Buen comienzo, sigue así."
  - la mitad o más: "Vas por la mitad, la cajita está cerca."
  - todos: "Día perfecto. Tu cajita está lista."

## 8. Modelo de datos sugerido

```ts
type Categoria = 'salud' | 'mente' | 'estudio' | 'movimiento' | 'descanso';

interface Habito {
  id: string;
  nombre: string;
  categoria: Categoria;
  icono: 'agua' | 'leer' | 'caminar' | 'meditar' | 'codigo' | 'dormir';
  horario?: string;   // "Antes de dormir", "Lun a vie"…
  dias?: number[];    // 0-6; vacío = todos los días
  creadoEn: string;   // ISO
}

interface Registro {
  habitoId: string;
  fecha: string;      // YYYY-MM-DD (un registro = hábito cumplido ese día)
}

interface Pin {
  id: string;
  habitoId?: string;
  material: 'carton' | 'metal' | 'esmalte' | 'oro';
  hito?: 3 | 7 | 14 | 30;
  especial?: string;  // "dia-perfecto", "madrugador"…
  ganadoEn: string;
  enChaqueta: boolean;
}
```

**Datos de ejemplo** (los de la referencia):

| Hábito | Categoría | Racha hasta ayer |
|---|---|---|
| Beber 2 L de agua | Salud | 9 |
| Leer 20 minutos | Estudio | 21 |
| Salir a caminar | Movimiento | 2 |
| Meditar | Mente | 0 |
| Programar 1 hora | Estudio | 12 |
| Dormir antes de las 00:00 | Descanso | 5 |

## 9. Plan de implementación sugerido

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Para el MVP los datos van en `localStorage`; más adelante se puede pasar a Supabase con usuarios.
- **Fuentes:** con `next/font/google` (Instrument Serif, Inter, Caveat, Silkscreen).
- **Tokens:** los de la sección 3, en `tailwind.config` (colors, fontFamily, boxShadow `solid`) o como CSS variables.
- **Componentes:**
  - `SunsetBackground`, `Header`, `Greeting`
  - `TodayPanel`, `HabitRow`, `WeekPips`, `PinBadge` (props: forma, material, icono, tamaño)
  - `ProgressCard`, `DailyPinCard`, `DailyNote`
  - `RecentPins`, `Heatmap`
  - `Nubi` (props: `pose`, `mood`, `tono`)
- **Lógica:** un hook `useHabits()` (CRUD, toggle del día, racha, próximo hito y datos del heatmap) y funciones puras para la racha y los hitos, con tests.
- **Criterios de aceptación:**
  - en `/` se ve igual a `referencia/hoy-atardecer.html` a 1360px;
  - a 390px se apila bien;
  - marcar hábitos actualiza todo lo de la sección 7;
  - los datos persisten al recargar.
