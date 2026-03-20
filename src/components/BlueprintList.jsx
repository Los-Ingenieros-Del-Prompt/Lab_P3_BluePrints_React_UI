/**
 * BlueprintList.jsx
 * Requisito 2:
 *  - Tabla con columnas: Nombre del plano, Número de puntos, botón Open.
 *  - Al hacer clic en Open llama onSelect(bp).
 */
export default function BlueprintList({ items = [], onSelect, currentName }) {
  if (!items.length) return <p className="empty-msg">Sin resultados para este autor.</p>

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="bp-table">
        <thead>
          <tr>
            <th>Blueprint name</th>
            <th style={{ textAlign: 'right' }}>Points</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((bp) => (
            <tr key={bp.name} className={currentName === bp.name ? 'row-active' : ''}>
              <td>{bp.name}</td>
              <td style={{ textAlign: 'right' }}>{bp.points?.length ?? 0}</td>
              <td>
                <button className="btn" onClick={() => onSelect(bp)}>
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
