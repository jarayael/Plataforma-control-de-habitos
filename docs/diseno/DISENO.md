# pinbox — Guía de diseño

Pantallas **Hoy** y **Mis pines**, y la **celebración** al ganar un pin · estilo **Atardecer** · mascota **Nubi**

> Fuente de verdad visual: los archivos de `referencia/`. Los `.html` son vistas estáticas para abrir en el navegador y los `.dc.html` son la fuente del canvas de diseño, con toda la lógica. Si algo de esta guía no calza con la referencia, manda la referencia.

---

## 1. Concepto

- **pinbox** es una web para registrar hábitos diarios.
- Cada hábito lleva una **racha** (días seguidos cumplidos). Al llegar a ciertos hitos de racha se gana un **pin** coleccionable:
  - 3 días → pin de **cobre**
  - 7 días → pin de **plata**
  - 14 días → pin de **oro**
  - 30 días → pin de **diamante**
- Completar **todos** los hábitos del día abre una **cajita sorpresa** con un pin especial (por ejemplo, "Día perfecto").
- Los pines se coleccionan y se "prenden" en una **chaqueta** del perfil, con un máximo de 8 a la vista (sección 10).
- La mascota **Nubi** (nombre provisional) es una nube que reacciona a tu progreso del día.
- Estilo **Atardecer**: un cielo de atardecer pintado con cerros, un panel crema flotante con borde de tinta índigo y sombra sólida desplazada, titulares serif y toques arcade sutiles (etiquetas pixel, estrellas pixeladas, "INSERT COIN").

## 2. Archivos

| Archivo | Qué es |
|---|---|
| `referencia/hoy-atardecer.html` | Pantalla Hoy (ejemplo: 3 de 6 hábitos hechos), con los pines nuevos. |
| `referencia/mis-pines.html` | Pantalla Mis pines, con la chaqueta universitaria y 6 pines puestos. |
| `referencia/celebracion.html` | Los 4 avisos de "¡Ganaste un pin!", uno por nivel, con sus animaciones. El botón "Repetir animación" es solo para revisar: **no va en la app**. |
| `referencia/*.dc.html` | Fuente de cada diseño. `{{valor}}` es un valor calculado, `<sc-for>` es un bucle y `<sc-if>` un condicional. La lógica y los datos de ejemplo están en `renderVals()`, al final. |
| `datos/pines-niveles.json` | Colores, franjas, estrellas, rayos, corona y reflejos de los pines. |
| `datos/chaquetas.json` | Las 3 chaquetas y la posición de sus 8 espacios. |
| `assets/chaquetas/*.svg` | Las 3 chaquetas, sin pines. `viewBox="0 -10 480 540"`. |
| `assets/nubi-*.svg` | Las poses de Nubi, con la paleta atardecer. `nubi-pin` es la nueva, de la tarjeta Especiales. |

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
     - Lista de hábitos. Cada fila lleva un ícono de 46px en un círculo del color de su categoría, el nombre con "categoría · horario", 7 cuadritos de la semana (10px), "N DÍAS" en pixel, el mini pin del próximo hito (34px) y un botón check circular de 46px.
   - **Lateral** (`flex: 1 1 280px`):
     - **Tu progreso:** anillo de 92px (pista `lilac-200`, avance `coral`), mensaje y "COMBO xN".
     - **Pin del día:** tarjeta oscura `ink` con texto `#D9D3EE`, Nubi con la cajita y "Abrir cajita" (botón peach) al 100%. Si no se ha completado el día, muestra "3/6 · INSERT COIN".
     - **Nota del día:** papel blanco con renglones (`repeating-linear-gradient` cada 30px, línea `#EEE7F7`), rotado −1.2°, texto en Caveat 24/30 y firma "— J." en coral oscuro.
5. **Fila inferior:**
   - **Pines recientes:** 5 pines de 84px, en cajas de 104px, en abanico (left 0/18/36/54/72%, top 44/18/4/18/44px, rotación −16/−8/0/8/16°) y un botón "Ver mi chaqueta →".
   - **Últimas 12 semanas:** heatmap de 12×7 con celdas de 24px, gap de 6px y radio de 5px.
6. **Responsive:** todo usa `flex-wrap`. En móvil (390px) las columnas se apilan. Bajo 600px el encabezado tiene dos filas: el logo a la izquierda y la inicial a la derecha, y debajo el menú a todo el ancho con las 4 pestañas en una sola línea. Las celdas del heatmap se achican (24px como máximo) para que las 12 semanas quepan sin scroll horizontal.

### Estados de la fila de hábito

| | Pendiente | Hecho |
|---|---|---|
| Fondo de la fila | transparente | `#FFF4EC` |
| Botón check | blanco, check `#D6CCE8` | `coral`, check blanco |
| Cuadrito de hoy | blanco | `coral` |
| Días anteriores | `lavender` si se cumplió, `#F1ECF7` si no | (igual) |

## 5. Sistema de pines

**Forma según categoría:** Salud = gota · Mente = círculo · Estudio = hexágono · Movimiento = estrella · Descanso = escudo. **Ícono según hábito.** Ambos siguen igual que antes, en un viewBox de 80×80.

**Nivel según hito.** Cada nivel conserva lo del anterior y agrega algo:

| Nivel | Material | Hito | Aro | Marco | Estrellas |
|---|---|---|---|---|---|
| 1 | cobre | 3 | `#8F4A26` | borde simple | 1 |
| 2 | plata | 7 | `#7F8BA1` | + borde blanco | 2 |
| 3 | oro | 14 | `#B97908` | + rayos | 3 (blancas) |
| 4 | diamante | 30 | `#3E9DC4` | + corona | 4 |

**Cara metálica:** un gradiente lineal en diagonal, de (0,0) a (1,1), con 4 franjas **planas**. Cada corte lleva dos stops en la misma posición, para que no se difumine. Colores y cortes en `datos/pines-niveles.json`.

**Cómo se dibuja**, de atrás hacia adelante (el SVG lleva `overflow: visible`, porque rayos, corona y estrellas se salen del 80×80):
1. rayos (nivel 3+): sombra ink desplazada `translate(2 3)`, relleno con las franjas del material y trazo ink de 2.5;
2. forma: sombra ink `translate(3 4)` y relleno con el color del aro;
3. cara: la forma al 78% con las franjas;
4. borde blanco (nivel 2+): la forma al 90%, sin relleno, trazo `#FFFFFF` de 2.6;
5. contorno: la forma sin relleno, trazo ink de 3. Va **después** del borde blanco, para que no lo tape;
6. reflejo: trazo blanco de 3 al 75%, con un path por categoría (`reflejoPorCategoria`);
7. ícono: trazo ink de 3 en todos los materiales;
8. corona (nivel 4): `#FFD04A`, trazo ink de 3, con un punto coral en `(40,-1)` de r 3;
9. estrellas: trazo ink de 2.5.

**Variantes:**
- **Mini** (34 px, en la lista de Hoy): sin estrellas, porque no se distinguen.
- **Especiales** ("Día perfecto", oro; "Madrugador", plata): con el marco de su material, pero sin estrellas, porque no tienen niveles.
- **Por ganar:** silueta `#F5F0FC` con trazo punteado `#A79DC9` (3, `6 5`) e ícono `#B9AFD8`. Los de 14 y 30 días muestran también la silueta de sus rayos (trazo `#CFC7E4` de 2), y el de 30, la de su corona (trazo `#A79DC9` de 2.5).
- **Sobre fondo oscuro:** contorno blanco tipo sticker, con 4 `drop-shadow` de 1.5 px (arriba, abajo, izquierda y derecha).

**En Hoy:** los pines del abanico bajan de 104 a 84 px, dentro de la misma caja de 104 px (margen de 10), para que los rayos no se tapen entre sí.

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
  - `pin` (nueva): igual a `nota`, pero con un pin dorado en la mano en vez del lápiz. Va en la tarjeta Especiales, a 104×111 px.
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
  material: 'cobre' | 'plata' | 'oro' | 'diamante';
  hito?: 3 | 7 | 14 | 30;
  especial?: string;  // "dia-perfecto", "madrugador"…
  ganadoEn: string;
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
  - en `/` se ve igual a `referencia/hoy-atardecer.html` a 1360px, salvo el heatmap y el abanico, que dependen de los datos reales;
  - a 390px se apila bien;
  - marcar hábitos actualiza todo lo de la sección 7;
  - los datos persisten al recargar.

---

## 10. Pantalla Mis pines (`/mis-pines`)

Mismo cielo, encabezado, panel y tarjetas que Hoy.

1. **Encabezado:** "Mis pines" es la pestaña activa.
2. **Saludo:** etiqueta pixel "TU COLECCIÓN", H1 "Mis *pines.*" y "Cada uno cuenta una racha. Prende tus favoritos en la chaqueta." (`max-width: 600px`, padding inferior de 84px).
3. **Panel**, con Nubi asomada y dos columnas (gap 36px):
   - **Mi chaqueta** (`flex: 1.2 1 380px`):
     - subtítulo "Universitaria · 6 de 8 pines puestos" (`role="status"`);
     - caja `lilac-50` con borde `lilac-200` y radio 20, con la chaqueta (`max-width: 440px`, `aspect-ratio: 480 / 540`) y los 8 espacios encima;
     - selector: flecha, 3 miniaturas y flecha. La elegida lleva borde coral y fondo `row-done`. Las flechas dan la vuelta (de la última a la primera). Bajo 520 px se ocultan los nombres, pero se mantiene el `aria-label`;
     - ayuda: "Toca un pin de tu colección para prenderlo. Tócalo en la chaqueta para quitarlo."
   - **Colección** (`flex: 1.3 1 460px`): "10 de 26 pines ganados" y una fila por hábito, con su nombre, "categoría · racha de N días" (o "sin racha todavía") y sus 4 pines con "3 DÍAS", "7 DÍAS", "14 DÍAS" y "30 DÍAS" debajo. Cada casilla mide 68 px y el pin, 50 px. Los que están puestos llevan borde coral, fondo `row-done` y un check coral en la esquina.
4. **Fila inferior:**
   - **A un día de ganar** (tarjeta ink con sombra coral): los 2 hábitos más cerca de su próximo pin, con el pin, "2/3 DÍAS" y una barra con un segmento por día (`coral` los cumplidos, `#544A85` los que faltan).
   - **Especiales:** los pines de la cajita, con Nubi en pose `pin`.

### Reglas

- **Prender:** tocar un pin ganado lo pone en el primer espacio libre. Tocarlo de nuevo, en la colección o en la chaqueta, lo quita y deja ese espacio vacío, sin correr los demás.
- **Chaqueta llena:** los pines sin poner no hacen nada al tocarlos y lo dicen en su `aria-label`.
- **Cambiar de chaqueta** no mueve los pines: el espacio N es el mismo en las tres; solo cambia su posición.
- **Las 3 chaquetas están disponibles** desde el inicio. La universitaria es la inicial.
- **Nubi:** 0 puestos, curioso, "¿prendemos uno?" · entre 1 y 7, normal, "¡quedan N espacios!" / "¡queda 1 espacio!" · 8 puestos, feliz, "¡chaqueta llena!".
- **Pin repetido** (una racha nueva alcanza un hito ya ganado): se usa el más reciente y la etiqueta suma las veces, "7 DÍAS ×2". Cuenta como 1 en el total. Si el que está en la chaqueta es uno anterior del mismo tipo, también cuenta como puesto: no se puede llevar dos veces el mismo. Lo mismo vale para "Día perfecto", que se puede ganar cada día.
- **Hábito eliminado:** si tiene pines, su fila sigue al final con el nombre guardado en el pin y "hábito eliminado", y muestra solo los pines ganados.
- **Total:** 4 por cada hábito actual, más los ganados de hábitos eliminados, más los especiales que se muestran.
- **Especiales:** "Día perfecto" se muestra siempre (en silueta si falta). "Madrugador" solo si el usuario lo tiene, porque aún no existe una forma de ganarlo.
- **Tarjeta de cercanía:** ordena por días que faltan y omite los hábitos sin racha y los que ya pasaron los 30 días. Si a todos les falta 1 día, título "A un día de ganar" y "Te falta un solo día para estos dos." (o "para este."). Si no, título "Tus próximos pines" y "Los que tienes más cerca.". Sin candidatos: "Empieza una racha y tu próximo pin aparecerá aquí."

## 11. Celebración al ganar un pin

Reemplaza el aviso actual. Es un diálogo a pantalla completa, con la tarjeta al centro (`max-width: 360px`).

**Tarjeta:** "NIVEL 3 · ORO", pin de 150 px con estrellas, "¡Ganaste un pin!", nombre del hábito, una frase, el botón "Prender en mi chaqueta", el siguiente nivel y una X para cerrar (también con Escape).

| Nivel | Fondo | Efectos | Frase | Pie |
|---|---|---|---|---|
| Cobre | `#5E519F` | 10 chispas | 3 días seguidos. Así empiezan las rachas. | SIGUIENTE: PLATA, A LOS 7 DÍAS |
| Plata | `#54479A` | 18 chispas, más lejos | Una semana completa sin fallar. | SIGUIENTE: ORO, A LOS 14 DÍAS |
| Oro | `#463A8C` | rayos, 28 chispas de confeti y Nubi feliz | Dos semanas. Ya es parte de tu día. | SIGUIENTE: DIAMANTE, A LOS 30 DÍAS |
| Diamante | el cielo de atardecer | rayos, lluvia de 54 estrellas pixeladas y Nubi con corona | 30 días seguidos. Completaste la serie. | NIVEL MÁXIMO |

**"Día perfecto":** los efectos del oro, "PIN ESPECIAL", sin estrellas, "Completaste todos tus hábitos de hoy." y sin pie.

**Botón principal:** pone el pin en el primer espacio libre y cierra (o muestra el siguiente, si se ganaron varios). Si ya hay uno igual puesto, dice "¡Genial!" y solo cierra. Si la chaqueta está llena, dice "Ver mi chaqueta" y lleva a `/mis-pines`.

**Animación** (curva `cubic-bezier(.2,.8,.3,1)`):

| Pieza | Espera | Dura | Entra desde |
|---|---|---|---|
| Tarjeta | 0 s | 0,6 s | 28 px más abajo, al 94% y transparente |
| Rayos | 0,2 s | 1,4 s | girados −70° y al 20% |
| Lluvia | 0,2 a 1,7 s | 1,5 s | 360 px más arriba |
| Pin | 0,25 s | 0,7 s | escala 0, con rebote a 114% |
| Chispas | 0,45 s | 0,8 s | el centro de la tarjeta |
| Nubi | 0,8 s | 0,5 s | escondida detrás de la tarjeta |
| Estrellas | 1 s, y 0,22 s más cada una | 0,4 s | escala 0, con rebote a 150% |

Con `prefers-reduced-motion: reduce` todo aparece de inmediato en su lugar final. Nada depende de la animación para verse.

## 12. Chaquetas

- **Universitaria:** índigo, mangas crema, franjas coral y la P de pinbox. Con perchero. 5 espacios a la izquierda y 3 a la derecha, para dejarle lugar a la P.
- **Bomber:** negra, forro naranja y cierre dorado. Sin perchero. 4 y 4.
- **Cortaviento:** verde oscuro neutro, con capucha y cierre coral. 4 y 4.

Cada espacio es un cuadrado de 63 unidades (sobre 480 de ancho), centrado en `x,y` y girado `giro` grados. El pin ocupa el 86%. Vacío: círculo punteado `lilac-200` de 2 px, al 84%.

## 13. Datos nuevos y migración

```ts
type Material = 'cobre' | 'plata' | 'oro' | 'diamante';
type ModeloChaqueta = 'universitaria' | 'bomber' | 'cortaviento';

interface Chaqueta {
  modelo: ModeloChaqueta;
  espacios: (string | null)[]; // siempre 8; cada uno es el id de un pin
}
// Datos suma: chaqueta: Chaqueta
```

`espacios` reemplaza a `enChaqueta`, porque ahora importa en qué lugar va cada pin.

**⚠️ "oro" cambia de significado.** Antes era el pin de 30 días y ahora es el de 14. No basta con renombrar. Para migrar un pin guardado:
1. si tiene `hito`, su material es el del hito (3 cobre, 7 plata, 14 oro, 30 diamante), sin mirar el material anterior;
2. si no tiene `hito` (especiales): `carton` → `cobre`, `metal` → `plata`, `esmalte` → `oro`, y `oro` se queda en `oro`.

Así la migración se puede repetir sin dañar nada. Se aplica al leer `pinbox:v1` y al importar un respaldo antiguo. Si falta `chaqueta`, se crea con la universitaria y los pines que tenían `enChaqueta: true` en los primeros espacios.

**Coherencia:** si un pin se retira (al desmarcar un hábito), también sale de `espacios`. "Empezar de cero" vacía los 8 espacios y conserva el modelo de chaqueta.
