import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1: carga un resultado y lo ve al consultar el equipo', async () => {
    const partido = { fecha: 4, local: 'curupay', visitante: 'boca', golesLocal: 3, golesVisitante: 2 }

    const alta = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partido),
    })
    const creado = await alta.json()
    const consulta = await fetch(`${url}/equipos/boca/partidos`)

    expect(alta.status).toBe(201)
    expect(consulta.status).toBe(200)
    expect(await consulta.json()).toContainEqual(creado)
  })
})
