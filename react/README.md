# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido (implementada)

`TarjetaPartido` muestra cada partido en una tarjeta: fecha, equipos y marcador. El ganador va en negrita con "Ganó"; si empatan dice "Empate" y si no se jugó, "Por jugar". `App.tsx` las lista debajo de los equipos.

Probar: `npm test`, `npm run e2e` o `npm run dev`. Spec en `specs/tarjeta-partido/`.
