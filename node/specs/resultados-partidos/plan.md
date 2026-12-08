# Plan: Resultados y partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts` (el README indica que los dos endpoints van ahí).

## Enfoque
- Agregar `POST /partidos` y `GET /equipos/:id/partidos` sobre el `fixture` en memoria.
- Funciones chicas: `buscarEquipo`, `esPartidoValido` (devuelve mensaje de error o nada), `crearPartido`, `listarPartidosDeEquipo`.
- Handlers validan, llaman a la función y responden.
- Tests unitarios con supertest, uno por CA, en `tests/partidos.test.ts`.

## Estándares que aplican
- Handler máx. 15 líneas, función máx. 20, archivo máx. 150.
- Errores `{ "error": "mensaje en español" }`; sin `any`; sin números mágicos.
- Nombres de dominio en español.

## Riesgos y casos borde
- `fixture` es compartido: los tests no deben depender del orden (cada test usa ids/equipos propios o mide diferencias).
- Si `app.ts` se acerca a 150 líneas, hay que dividir (pedir permiso por el segundo archivo).
- Body ausente o no objeto: tratar como `400`.
