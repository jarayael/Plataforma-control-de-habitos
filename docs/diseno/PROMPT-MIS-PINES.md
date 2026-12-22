# Prompt para Claude Code: Mis pines

Pega esto en Claude Code, en la rama `rediseno-frontend`:

```
Implementa la pantalla "Mis pines", los nuevos niveles de los pines, la celebración y las tres chaquetas en la rama actual (rediseno-frontend). El plan ya está aprobado: empieza directo y pregúntame solo si algo te bloquea.

REFERENCIAS
- Lee completo docs/diseno/DISENO.md. Cambió: la sección 5 es nueva y se agregaron las secciones 10 a 13.
- Referencias visuales exactas, en docs/diseno/referencia/: mis-pines.html, celebracion.html y hoy-atardecer.html (actualizada con los pines nuevos). La lógica está en los .dc.html, en renderVals().
- Usa los datos de docs/diseno/datos/ (paths, colores y posiciones) y los SVG de docs/diseno/assets/. No los redibujes a ojo.

ETAPAS (un commit cada una, con tests para la lógica)
1. Materiales y migración: cobre, plata, oro y diamante. Ojo: "oro" era el pin de 30 días y ahora es el de 14, así que migra según el hito, como dice la sección 13. Aplica la migración al leer pinbox:v1 y al importar respaldos antiguos, que deben seguir funcionando. Prueba que migrar dos veces dé el mismo resultado.
2. PinBadge: marco por nivel, estrellas, variante mini sin estrellas, silueta por ganar y contorno para fondo oscuro. Usa useId() para los gradientes. Actualiza la pantalla Hoy.
3. Chaqueta: modelo y 8 espacios en los datos, en lugar de enChaqueta. Prender, quitar, cambiar de modelo y retirar de la chaqueta los pines que se pierden al desmarcar un hábito.
4. Pantalla /mis-pines con las reglas de la sección 10. Comparte cielo, encabezado y Ajustes con Hoy, sin duplicar código. Las chaquetas van en public/chaquetas/ como imágenes.
5. Celebración: reemplaza PinModal según la sección 11, con prefers-reduced-motion y foco correcto. El botón "Repetir animación" de la referencia no va.
6. Navegación: "Mis pines", el avatar y "Ver mi chaqueta" llevan a /mis-pines, y "Hoy" lleva a /. "Estadísticas" sigue sin destino.

DATOS DE EJEMPLO
- Entrega los 10 pines que corresponden a las rachas de ejemplo: agua 3 y 7; leer 3, 7 y 14; código 3 y 7; dormir 3; Día perfecto y Madrugador.
- Espacios de la chaqueta, en orden: leer 14, agua 7, dormir 3, Día perfecto, vacío, código 7, Madrugador, vacío.
- El abanico de "Pines recientes" va a diferir de la referencia, porque se ordena por fecha real. Está bien.

NO CAMBIES: corregir días anteriores, exportar, importar, empezar de cero, la nota ni el modal de hábitos.

ENTREGA
- Corre npm test, npm run lint y npm run build.
- Compara capturas a 1360 px y 390 px con las referencias, incluidas las tres chaquetas y los cuatro niveles de la celebración.
- Haz push al final y dime cómo ver cada nivel de la celebración en mi navegador.
```
