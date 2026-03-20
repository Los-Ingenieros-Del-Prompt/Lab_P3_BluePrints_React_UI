/**
 * BlueprintsPage.jsx
 * Página principal – cumple requisitos 1-6 del laboratorio:
 *  1. Canvas visible en todo momento.
 *  2. Input de autor + tabla con nombre, puntos y botón Open.
 *  3. Al abrir un plano: nombre actual en DOM (estado Redux), canvas actualizado.
 *  4. Usa blueprintsService (mock o real según VITE_USE_MOCK).
 *  5. Estado global via Redux (no se manipula el DOM directamente).
 *  6. Estilos con CSS propio + indicadores de carga/error.
 */
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchAuthors,
  fetchByAuthor,
  fetchBlueprint,
  createBlueprint,
  clearError,
  selectTop5ByPoints,
} from '../features/blueprints/blueprintsSlice.js'
import BlueprintCanvas from '../components/BlueprintCanvas.jsx'
import BlueprintList from '../components/BlueprintList.jsx'
import BlueprintForm from '../components/BlueprintForm.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'

export default function BlueprintsPage() {
  const dispatch = useDispatch()
  const { byAuthor, current, status, authorStatus, createStatus, error } = useSelector(
    (s) => s.blueprints,
  )
  const top5 = useSelector(selectTop5ByPoints)

  const [authorInput, setAuthorInput] = useState('')
  const [selectedAuthor, setSelectedAuthor] = useState('')
  const [showForm, setShowForm] = useState(false)

  const items = byAuthor[selectedAuthor] || []

  // Cargar autores al montar
  useEffect(() => {
  if (localStorage.getItem('token')) {
    dispatch(fetchAuthors())
  }
}, [dispatch])

  // Total de puntos del autor seleccionado
  const totalPoints = useMemo(
    () => items.reduce((acc, bp) => acc + (bp.points?.length ?? 0), 0),
    [items],
  )

  const handleGetBlueprints = () => {
    if (!authorInput.trim()) return
    setSelectedAuthor(authorInput.trim())
    dispatch(fetchByAuthor(authorInput.trim()))
  }

  const handleOpen = (bp) => {
    dispatch(fetchBlueprint({ author: bp.author, name: bp.name }))
  }

  const handleCreate = (payload) => {
    dispatch(createBlueprint(payload)).then((action) => {
      if (createBlueprint.fulfilled.match(action)) {
        setShowForm(false)
        // Recargar lista del autor si coincide
        if (selectedAuthor && action.payload.author === selectedAuthor) {
          dispatch(fetchByAuthor(selectedAuthor))
        }
      }
    })
  }

  const handleRetry = () => {
    dispatch(clearError())
    if (selectedAuthor) dispatch(fetchByAuthor(selectedAuthor))
    else dispatch(fetchAuthors())
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1.1fr 1.4fr', gap: 24, alignItems: 'start' }}>
      {/* ── Panel izquierdo ── */}
      <section className="grid" style={{ gap: 16 }}>

        {/* Buscador */}
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Blueprints</h2>
          <ErrorBanner message={error} onRetry={handleRetry} />
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              className="input"
              placeholder="Author"
              value={authorInput}
              onChange={(e) => setAuthorInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGetBlueprints()}
            />
            <button
              className="btn primary"
              onClick={handleGetBlueprints}
              disabled={authorStatus === 'loading'}
            >
              {authorStatus === 'loading' ? 'Buscando…' : 'Get blueprints'}
            </button>
          </div>
        </div>

        {/* Tabla de resultados */}
        <div className="card">
          <h3 style={{ marginTop: 0 }}>
            {selectedAuthor ? `Planos de ${selectedAuthor}:` : 'Resultados'}
          </h3>
          {status === 'loading' && <p className="muted">Cargando autores…</p>}
          <BlueprintList
            items={items}
            onSelect={handleOpen}
            currentName={current?.name}
          />
          {!!items.length && (
            <p style={{ marginTop: 12, fontWeight: 700 }}>
              Total de puntos del autor:{' '}
              <span style={{ color: '#93c5fd' }}>{totalPoints}</span>
            </p>
          )}
        </div>

        {/* Top-5 memo selector */}
        {top5.length > 0 && (
          <div className="card">
            <h4 style={{ marginTop: 0, color: '#94a3b8' }}>Top 5 por puntos</h4>
            <ol style={{ margin: 0, paddingLeft: 20 }}>
              {top5.map((bp) => (
                <li key={`${bp.author}/${bp.name}`} style={{ marginBottom: 4 }}>
                  <button
                    className="btn"
                    style={{ padding: '3px 10px', fontSize: '0.85rem' }}
                    onClick={() => handleOpen(bp)}
                  >
                    {bp.author} / {bp.name}
                    <span style={{ marginLeft: 8, color: '#fbbf24' }}>
                      {bp.points?.length ?? 0} pts
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Formulario de creación (ruta protegida por JWT) */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, color: '#94a3b8' }}>Crear nuevo plano</h4>
            <button className="btn" onClick={() => setShowForm((v) => !v)}>
              {showForm ? 'Cancelar' : '+ Nuevo'}
            </button>
          </div>
          {showForm && (
            <div style={{ marginTop: 12 }}>
              <BlueprintForm onSubmit={handleCreate} loading={createStatus === 'loading'} />
            </div>
          )}
        </div>
      </section>

      {/* ── Panel derecho: canvas ── */}
      <section className="card" style={{ position: 'sticky', top: 24 }}>
        {/* Requisito 5: nombre del plano en el DOM como parte del estado Redux */}
        <h3 style={{ marginTop: 0 }}>
          Plano actual:{' '}
          <span style={{ color: '#93c5fd' }}>{current?.name ?? '—'}</span>
        </h3>
        {current && (
          <p style={{ margin: '0 0 10px', fontSize: '0.85rem', color: '#94a3b8' }}>
            Autor: <strong style={{ color: '#e2e8f0' }}>{current.author}</strong>
            &nbsp;·&nbsp;
            Puntos: <strong style={{ color: '#fbbf24' }}>{current.points?.length ?? 0}</strong>
          </p>
        )}
        <BlueprintCanvas points={current?.points ?? []} />
      </section>
    </div>
  )
}
