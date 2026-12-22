# pinbox

Web para registrar hábitos diarios. Cada hábito lleva una racha y, al llegar a 3, 7, 14 y 30 días, se gana un pin de cobre, plata, oro o diamante.

## Funcionalidades

- Marcar hábitos del día, con racha, semana y próximo pin
- Corregir los últimos 7 días tocando los cuadritos de la semana
- Agregar y eliminar hábitos
- Cajita con el pin "Día perfecto" al completar todos los hábitos
- Celebración distinta para cada nivel de pin
- Mis pines: colección completa y una chaqueta, con 3 modelos, para prender hasta 8
- Nota del día, pines recientes y mapa de las últimas 12 semanas
- Nubi, la mascota, que reacciona a tu progreso
- Respaldo en Ajustes: exportar, importar y empezar de cero
- Los datos se guardan en el navegador (`localStorage`, clave `pinbox:v1`)

## Cómo usarla

Necesita [Node.js](https://nodejs.org).

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>. La primera vez carga 6 hábitos de ejemplo.

| Comando | Qué hace |
|---|---|
| `npm test` | Corre los tests de la lógica |
| `npm run lint` | Revisa el código |
| `npm run build` | Crea la versión de producción |
| `npm start` | Sirve la versión de producción |

## Estructura

```
app/         → páginas, fuentes y tokens de diseño (globals.css)
components/  → componentes de Hoy, Mis pines y la celebración
hooks/       → useHabits: estado y guardado
lib/         → lógica pura con tests
docs/diseno/ → guía y referencia visual
legacy/      → primera versión de la app (HTML, CSS y JS)
```
