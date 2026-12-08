# Revisión: tarjeta-partido

Agente: `revisor` (solo lectura, no corrió tests).
Contra: `spec.md`, `docs/estandares/general.md`, `docs/estandares/react.md`.

**Veredicto: APROBADA CON OBSERVACIONES MENORES**

## 1. Historias de usuario

| Historia | Estado | E2E |
|---|---|---|
| HU-1 (tarjeta con equipos, fecha y marcador) | Cumplida | `react/e2e/partidos.spec.ts`, test "HU-1" |
| HU-2 (marca quién ganó) | Cumplida | `react/e2e/partidos.spec.ts`, test "HU-2" |

## 2. Criterios de aceptación

Tests en `react/src/components/TarjetaPartido.test.tsx`.

| CA | Estado | Nota |
|---|---|---|
| CA-1 | Cumplido | nombres, marcador y fecha |
| CA-2 | Cumplido | "Por jugar" sin marcador ni ganador |
| CA-3 | Cumplido | el unitario solo prueba visitante ganador; el local ganador lo cubre el E2E HU-2 |
| CA-4 | Cumplido | "Empate" y nadie con "Ganó" |

## 3. Estándares

Cumple: nombres, `import type`, sin `any`, funciones cortas, componente de 60 líneas o menos, `key={partido.id}`, tests por rol, E2E en `e2e/`.

Incumple:
1. `Fecha {partido.fecha}` suelto en `TarjetaPartido.tsx:36`. Falta `TEXTO_FECHA`.
2. `Resultado` y `LadoProps` están en el componente, no en `types.ts`. Menor.
3. `aria-label="Partidos"` suelto en `App.tsx`. Menor.
4. Los estándares dicen "un solo E2E por tarea" pero `tasks.md` T4 pide uno por historia. Es una tensión entre documentos.

## 4. Tareas y alcance

- T1 a T5 marcadas y coherentes con lo hecho. README y estado `implementada` correctos.
- T3 marcada antes de los E2E: el revisor no pudo verificarlo.
- El plan dice `obtenerGanador`, el código tiene `obtenerResultado` (con `'por-jugar'`). Es un cambio de nombre y de forma, no de comportamiento.
- `react/src/estilos.css` agrega bordes, sombra y padding. El plan decía "sin estilos nuevos más allá de la negrita".
- `equipos.json` usa "River Plate" y "Boca Juniors" (nombres reales). `general.md` pide datos inventados. Son datos anteriores a la tarea.

## 5. Casos borde sin test

- Goles `null` en un solo equipo (el código lo trata como "Por jugar").
- Id de equipo desconocido.
- Local ganador en un unitario.

No se encontró código que exista solo para pasar un test.

## Comentarios para la clase

- La regla nueva de `react.md` (textos en constantes `TEXTO_*`) la agregué después de implementar. El revisor encontró que `Fecha` no la cumple: es un ejemplo de que cambiar estándares después deja deuda.
- El revisor corre con contexto limpio y no puede correr tests ni mirar git. Por eso marca como "no verificable" lo del orden de T3.
- Detectó una contradicción entre los estándares ("un solo E2E") y la plantilla de tareas (un E2E por historia). Eso es un problema de los documentos, no del código.
- No corregí nada después de la revisión, porque la consigna pide revisar.
