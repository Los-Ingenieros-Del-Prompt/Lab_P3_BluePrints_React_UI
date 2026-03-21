/**
 * BlueprintDetailPage.jsx
 * Vista de detalle para /blueprints/:author/:name
 * Carga el plano en el estado global y lo muestra con el canvas.
 */
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { fetchBlueprint } from '../features/blueprints/blueprintsSlice.js'
import BlueprintCanvas from '../components/BlueprintCanvas.jsx'

export default function BlueprintDetailPage() {
  const { author, name } = useParams()
  const dispatch = useDispatch()
  const bp = useSelector((s) => s.blueprints.current)
  const error = useSelector((s) => s.blueprints.error)

  useEffect(() => {
    dispatch(fetchBlueprint({ author, name }))
  }, [author, name, dispatch])

  if (error)
    return (
      <div className="card">
        <p style={{ color: '#f87171' }}>Error: {error}</p>
        <Link to="/" className="btn">
          ← Volver
        </Link>
      </div>
    )

  if (!bp || bp.name !== name)
    return (
      <div className="card">
        <p className="muted">Cargando plano…</p>
      </div>
    )

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ marginTop: 0 }}>{bp.name}</h2>
          <p style={{ color: '#94a3b8', margin: '0 0 4px' }}>
            Autor: <strong style={{ color: '#e2e8f0' }}>{bp.author}</strong>
          </p>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            Puntos: <strong style={{ color: '#fbbf24' }}>{bp.points?.length ?? 0}</strong>
          </p>
        </div>
        <Link to="/" className="btn">
          ← Volver
        </Link>
      </div>

      <div style={{ marginTop: 20 }}>
        <BlueprintCanvas points={bp.points ?? []} width={600} height={400} />
      </div>
    </div>
  )
}
