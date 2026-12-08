# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` (con su test `TarjetaPartido.test.tsx` al lado).
- Además, un cambio mínimo en `src/App.tsx` (pedido por el README) para listar las tarjetas; se prueba con el E2E.

## Enfoque
- Componente funcional con props `{ partido, equipos }`.
- Función pura `buscarNombre` (id → nombre, o el id si no existe) y `obtenerGanador` ('local' | 'visitante' | 'empate' | null) en el mismo archivo.
- Cada equipo es un `<li>` con `aria-label` = nombre; el ganador va en `<strong>` con la marca "Ganó".
- Sin estilos nuevos más allá de la negrita.

## Estándares que aplican
- Nombres en español sin tildes; `import type`; sin `any`.
- Componente ≤ 60 líneas, funciones ≤ 20; constantes con nombre para los textos.
- Tests por rol/label, ID de CA en el nombre; `key` estable en la lista de `App`.

## Riesgos y casos borde
- Goles `null` solo en uno de los dos: se trata como no jugado.
- Equipo desconocido: se muestra el id.
