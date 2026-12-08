import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const EQUIPOS: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá' },
  { id: 'river', nombre: 'River Corrientes' },
]

const PARTIDO_BASE: Partido = {
  id: 1,
  fecha: 3,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

function mostrar(cambios: Partial<Partido> = {}) {
  render(<TarjetaPartido partido={{ ...PARTIDO_BASE, ...cambios }} equipos={EQUIPOS} />)
}

function obtenerEquipo(nombre: string) {
  return screen.getByRole('listitem', { name: nombre })
}

describe('TarjetaPartido', () => {
  it('CA-1 muestra nombres, marcador y fecha de un partido jugado', () => {
    mostrar()

    expect(within(obtenerEquipo('Camba Cuá')).getByText('2')).toBeInTheDocument()
    expect(within(obtenerEquipo('River Corrientes')).getByText('1')).toBeInTheDocument()
    expect(screen.getByText('Fecha 3')).toBeInTheDocument()
  })

  it('CA-2 muestra "Por jugar" sin marcador ni ganador si los goles son null', () => {
    mostrar({ golesLocal: null, golesVisitante: null })

    expect(screen.getByText('Por jugar')).toBeInTheDocument()
    expect(screen.queryByText(/^\d+$/)).not.toBeInTheDocument()
    expect(screen.queryByText('Ganó')).not.toBeInTheDocument()
  })

  it('CA-3 marca "Ganó" solo en el equipo con más goles', () => {
    mostrar({ golesLocal: 0, golesVisitante: 2 })

    expect(within(obtenerEquipo('River Corrientes')).getByText('Ganó')).toBeInTheDocument()
    expect(within(obtenerEquipo('Camba Cuá')).queryByText('Ganó')).not.toBeInTheDocument()
  })

  it('CA-4 muestra "Empate" y nadie tiene "Ganó" si hay empate', () => {
    mostrar({ golesLocal: 1, golesVisitante: 1 })

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.queryByText('Ganó')).not.toBeInTheDocument()
  })
})
