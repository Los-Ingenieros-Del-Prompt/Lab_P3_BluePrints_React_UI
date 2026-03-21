/**
 * BlueprintForm.jsx
 * Formulario para crear un nuevo blueprint (requiere JWT con scope write).
 * Valida el JSON de puntos antes de llamar a onSubmit.
 */
import { useState } from 'react'

const DEFAULT_POINTS = '[{"x":20,"y":20},{"x":100,"y":20},{"x":100,"y":100},{"x":20,"y":100}]'

export default function BlueprintForm({ onSubmit, loading = false }) {
  const [author, setAuthor] = useState('')
  const [name, setName] = useState('')
  const [pointsJSON, setPointsJSON] = useState(DEFAULT_POINTS)
  const [jsonError, setJsonError] = useState(null)

  const handle = (e) => {
    e.preventDefault()
    setJsonError(null)
    let points
    try {
      points = JSON.parse(pointsJSON)
      if (!Array.isArray(points)) throw new Error('Debe ser un arreglo JSON')
    } catch {
      setJsonError('JSON de puntos inválido — usa el formato [{\"x\":0,\"y\":0}, ...]')
      return
    }
    onSubmit({ author, name, points })
  }

  return (
    <form onSubmit={handle} className="card" aria-label="Crear Blueprint">
      <h3 style={{ marginTop: 0 }}>Crear Blueprint</h3>

      <div className="grid cols-2">
        <div>
          <label htmlFor="bp-author">Autor</label>
          <input
            id="bp-author"
            className="input"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="juan.perez"
            required
          />
        </div>
        <div>
          <label htmlFor="bp-name">Nombre</label>
          <input
            id="bp-name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="mi-plano"
            required
          />
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <label htmlFor="bp-points">Puntos (JSON)</label>
        <textarea
          id="bp-points"
          className="input"
          rows={5}
          value={pointsJSON}
          onChange={(e) => setPointsJSON(e.target.value)}
          style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
        />
        {jsonError && (
          <p style={{ color: '#f87171', margin: '4px 0 0', fontSize: '0.85rem' }}>{jsonError}</p>
        )}
      </div>

      <div style={{ marginTop: 12 }}>
        <button className="btn primary" disabled={loading}>
          {loading ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}
