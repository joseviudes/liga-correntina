import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const PARTIDO_VALIDO = {
  fecha: 4,
  local: 'mandiyu',
  visitante: 'alvear',
  golesLocal: 2,
  golesVisitante: 0,
}

const PARTIDOS_INVALIDOS = [
  { caso: 'equipo inexistente', cambio: { local: 'no-existe' } },
  { caso: 'mismo equipo', cambio: { visitante: 'mandiyu' } },
  { caso: 'goles negativos', cambio: { golesLocal: -1 } },
  { caso: 'goles decimales', cambio: { golesVisitante: 1.5 } },
  { caso: 'goles no numericos', cambio: { golesLocal: 'dos' } },
  { caso: 'fecha cero', cambio: { fecha: 0 } },
  { caso: 'dato faltante', cambio: { golesLocal: undefined } },
]

describe('POST /partidos', () => {
  it('CA-1: carga un partido valido y devuelve 201 con id nuevo', async () => {
    const maximoId = Math.max(...fixture.map((partido) => partido.id))

    const res = await request(app).post('/partidos').send(PARTIDO_VALIDO)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: maximoId + 1, ...PARTIDO_VALIDO })
  })

  it.each(PARTIDOS_INVALIDOS)('CA-2: rechaza con 400 si hay $caso', async ({ cambio }) => {
    const cantidadAntes = fixture.length

    const res = await request(app)
      .post('/partidos')
      .send({ ...PARTIDO_VALIDO, ...cambio })

    expect(res.status).toBe(400)
    expect(typeof res.body.error).toBe('string')
    expect(fixture).toHaveLength(cantidadAntes)
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3: devuelve los partidos como local y visitante ordenados por fecha', async () => {
    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((partido: { id: number }) => partido.id)).toEqual([1, 6, 9])
  })

  it('CA-4: devuelve 404 si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/no-existe/partidos')

    expect(res.status).toBe(404)
    expect(typeof res.body.error).toBe('string')
  })
})
