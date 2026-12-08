# Resultados y partidos

**Módulo:** node
**Estado:** implementada

## Problema
Quiero cargar el resultado de un partido y consultar los partidos de un equipo.

## Decisiones
- `POST /partidos`: `fecha`, `local`, `visitante`, `golesLocal`, `golesVisitante` obligatorios; el `id` lo genera el servidor (máximo id + 1).
- Éxito: `201` con el partido creado.
- Error `400` con `{ "error": "..." }`: equipo inexistente, local igual a visitante, goles que no sean enteros >= 0, fecha que no sea entero >= 1.
- `GET /equipos/{id}/partidos`: partidos donde el equipo es local o visitante, ordenados por `fecha`, `200`. Sin partidos: `[]`. Equipo inexistente: `404` con `{ "error": "..." }`.
- Supuesto: no se validan partidos duplicados ni equipos que juegan dos veces en la misma fecha.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador de la liga | cargar un resultado y consultar los partidos de un equipo | ver reflejado lo que cargué |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido | hago `POST /partidos` | `201` y el partido con `id` nuevo |
| CA-2 | HU-1 | un partido con dato inválido (equipo inexistente, mismo equipo, goles o fecha inválidos) | hago `POST /partidos` | `400` con `error` y no se guarda |
| CA-3 | HU-1 | un equipo con partidos como local y visitante | hago `GET /equipos/{id}/partidos` | `200` con todos sus partidos ordenados por fecha |
| CA-4 | HU-1 | un `id` de equipo inexistente | hago `GET /equipos/{id}/partidos` | `404` con `error` |

## Fuera de alcance
- Partidos duplicados, editar o borrar partidos, tabla de posiciones, persistencia.
