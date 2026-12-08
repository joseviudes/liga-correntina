# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
Hoy la portada solo lista equipos. Se quiere ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- La tarjeta muestra nombres (de `equipos.json`), marcador y "Fecha N".
- Ganador: nombre y goles en negrita + marca "Ganó" (no solo color).
- Empate: nadie resaltado, etiqueta "Empate".
- Goles `null`: se muestra "Por jugar" en vez del marcador, sin ganador.
- Id de equipo desconocido: se muestra el id tal cual (supuesto, sin test).
- `TarjetaPartido` recibe `partido` y `equipos` por props. `App.tsx` lista todos los partidos en el orden del JSON, sin agrupar.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Hincha | ver cada partido en una tarjeta con equipos, fecha y marcador | conocer los resultados |
| HU-2 | Hincha | que la tarjeta marque quién ganó | verlo sin comparar los goles |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido jugado | se muestra la tarjeta | aparecen los nombres de ambos equipos, el marcador y "Fecha N" |
| CA-2 | HU-1 | un partido con goles `null` | se muestra la tarjeta | aparece "Por jugar" y no hay marcador ni ganador |
| CA-3 | HU-2 | un partido con más goles del local (o del visitante) | se muestra la tarjeta | solo ese equipo tiene la marca "Ganó" |
| CA-4 | HU-2 | un partido empatado | se muestra la tarjeta | aparece "Empate" y nadie tiene "Ganó" |

## Fuera de alcance
- Filtros, orden, agrupar por fecha, tabla de posiciones, escudos.
