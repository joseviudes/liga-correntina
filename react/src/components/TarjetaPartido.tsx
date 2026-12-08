import type { Equipo, Partido } from '../types'

const TEXTO_GANO = 'Ganó'
const TEXTO_EMPATE = 'Empate'
const TEXTO_POR_JUGAR = 'Por jugar'

type Resultado = 'local' | 'visitante' | 'empate' | 'por-jugar'

function buscarNombre(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function obtenerResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'por-jugar'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

type LadoProps = { nombre: string; goles: number | null; esGanador: boolean }

function Lado({ nombre, goles, esGanador }: LadoProps) {
  const contenido = (
    <>
      {nombre} {goles !== null && <span>{goles}</span>}
      {esGanador && <span> {TEXTO_GANO}</span>}
    </>
  )
  return <li aria-label={nombre}>{esGanador ? <strong>{contenido}</strong> : contenido}</li>
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const resultado = obtenerResultado(partido)

  return (
    <article className="tarjeta-partido">
      <p>Fecha {partido.fecha}</p>
      <ul>
        <Lado
          nombre={buscarNombre(equipos, partido.local)}
          goles={partido.golesLocal}
          esGanador={resultado === 'local'}
        />
        <Lado
          nombre={buscarNombre(equipos, partido.visitante)}
          goles={partido.golesVisitante}
          esGanador={resultado === 'visitante'}
        />
      </ul>
      {resultado === 'empate' && <p>{TEXTO_EMPATE}</p>}
      {resultado === 'por-jugar' && <p>{TEXTO_POR_JUGAR}</p>}
    </article>
  )
}
