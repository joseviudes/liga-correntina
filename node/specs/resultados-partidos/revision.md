# Revisión: resultados-partidos

Agente: `revisor` (solo lectura, no corrió tests ni `git diff`).
Contra: `spec.md`, `docs/estandares/general.md`, `docs/estandares/node.md`.

**Veredicto: APROBADO CON OBSERVACIONES**

## 1. Criterios de la spec

| Criterio | Estado | Código | Test |
|---|---|---|---|
| HU-1 | Cumplida | — | `node/e2e/partidos.e2e.test.ts:21-35` |
| CA-1 | Cumplido | `node/src/app.ts:61-69`, `:43-49` (id = máximo + 1) | `node/tests/partidos.test.ts:24-31` |
| CA-2 | Cumplido | `app.ts:33-41`, `:64-67` | `partidos.test.ts:33-43` (7 casos, verifica que no se guarda) |
| CA-3 | Cumplido en código | `app.ts:51-55`, `:76` | `partidos.test.ts:47-52` |
| CA-4 | Cumplido | `app.ts:72-74` | `partidos.test.ts:54-59` |

- Las tareas de `tasks.md` están marcadas y coinciden con lo hecho.
- El git log ("human in the loop dps de verdes") sugiere que T3 se marcó antes del E2E. No se pudo verificar.

## 2. Estándares

- `existeEquipo` (`app.ts:31`) es booleana sin prefijo `es`/`tiene`/`hay`.
- El texto `'El equipo no existe'` está duplicado en `app.ts:38` y `:73` (texto mágico).
- JSON malformado en el POST: el manejador por defecto de Express devuelve 400 en HTML, no `{error}`. Choca con "JSON siempre" (`node.md`).
- Los handlers están en `app.ts` y no en `<recurso>.routes.ts`. El README y el plan lo justifican, es aceptable.
- Nombres distintos del plan: `validarPartido` (plan: `esPartidoValido`), `existeEquipo` (plan: `buscarEquipo`). Menor.
- Límites cumplidos: `app.ts` 78 líneas, handlers de menos de 15, sin `any`, test de 60 líneas.

## 3. Tests y alcance

- **CA-3 no prueba el orden por fecha.** El JSON ya viene ordenado (ids 1, 6, 9). Falta un caso con partido cargado fuera de orden. El `sort` de `app.ts:54` queda sin probar.
- Casos borde sin test:
  - body ausente o no objeto (riesgo del plan)
  - JSON malformado
  - equipo sin partidos que devuelve `[]` (decisión de la spec)
  - `visitante` inexistente
  - fecha decimal o negativa
  - `golesVisitante` negativo
- No se encontró código que exista solo para que un test pase.
- Fuera de alcance: `node/package-lock.json` modificado y `package-lock.json` en la raíz sin seguimiento. Confirmar que no entraron dependencias nuevas.
- README y spec (`Estado: implementada`) coherentes con el código.

## Comentarios para la clase

- Edité `docs/estandares/node.md` (nueva regla: status HTTP en constantes `ESTADO_*`) y `react.md` (textos visibles en constantes `TEXTO_*`). Lo hice después de implementar la tarea de `node`, no antes. El código ya cumplía esas reglas.
- El revisor corre con contexto limpio y solo lee. No puede correr tests ni mirar `git diff`, así que dice qué no pudo verificar (por ejemplo, cuándo se marcó T3).
- El revisor encontró cosas reales que los tests en verde no mostraban: el orden por fecha (CA-3) no estaba probado y un JSON malformado devuelve HTML en vez de `{error}`.
- No corregí las observaciones, porque la consigna pide revisar, no arreglar. Quedan como mejoras para una próxima tarea.
