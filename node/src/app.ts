import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

// Los goles son null en partidos todavía sin resultado.
type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}
type Datos = Record<string, unknown>

const ESTADO_CREADO = 201
const ESTADO_INVALIDO = 400
const ESTADO_NO_ENCONTRADO = 404
const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

const esEntero = (valor: unknown, minimo: number) =>
  Number.isInteger(valor) && (valor as number) >= minimo

const existeEquipo = (id: unknown) => equipos.some((equipo) => equipo.id === id)

function validarPartido(datos: Datos): string | undefined {
  if (!esEntero(datos.fecha, FECHA_MINIMA)) return 'La fecha debe ser un entero mayor o igual a 1'
  if (!esEntero(datos.golesLocal, GOLES_MINIMOS) || !esEntero(datos.golesVisitante, GOLES_MINIMOS)) {
    return 'Los goles deben ser enteros mayores o iguales a 0'
  }
  if (!existeEquipo(datos.local) || !existeEquipo(datos.visitante)) return 'El equipo no existe'
  if (datos.local === datos.visitante) return 'Un equipo no puede jugar contra sí mismo'
  return undefined
}

function crearPartido(datos: Datos): Partido {
  const id = Math.max(0, ...fixture.map((partido) => partido.id)) + 1
  const { fecha, local, visitante, golesLocal, golesVisitante } = datos as Omit<Partido, 'id'>
  const partido = { id, fecha, local, visitante, golesLocal, golesVisitante }
  fixture.push(partido)
  return partido
}

function listarPartidosDeEquipo(idEquipo: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === idEquipo || partido.visitante === idEquipo)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const datos: Datos = req.body ?? {}
  const error = validarPartido(datos)
  if (error) {
    res.status(ESTADO_INVALIDO).json({ error })
    return
  }
  res.status(ESTADO_CREADO).json(crearPartido(datos))
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(ESTADO_NO_ENCONTRADO).json({ error: 'El equipo no existe' })
    return
  }
  res.json(listarPartidosDeEquipo(req.params.id))
})
