/**
 * BlueprintCanvas.jsx
 * Requisito 1 y 3:
 *  - Lienzo de 520×360 con fondo oscuro y grilla de referencia.
 *  - Dibuja segmentos consecutivos entre los puntos del plano.
 *  - Marca cada punto con un círculo amarillo.
 *  - Si no hay puntos muestra un mensaje en el canvas.
 */
import { useEffect, useRef } from 'react'

const GRID_SIZE = 40
const LINE_COLOR = '#93c5fd'   // azul claro
const POINT_COLOR = '#fbbf24'  // ámbar
const BG_COLOR = '#0b1220'
const GRID_COLOR = 'rgba(148,163,184,0.12)'

export default function BlueprintCanvas({ points = [], width = 520, height = 360 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // ── fondo ────────────────────────────────────────────────────────────────
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = BG_COLOR
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // ── grilla ───────────────────────────────────────────────────────────────
    ctx.strokeStyle = GRID_COLOR
    ctx.lineWidth = 1
    for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke()
    }
    for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke()
    }

    if (!points.length) {
      // ── mensaje vacío ─────────────────────────────────────────────────────
      ctx.fillStyle = 'rgba(148,163,184,0.5)'
      ctx.font = '15px ui-sans-serif, system-ui'
      ctx.textAlign = 'center'
      ctx.fillText('Selecciona un plano para visualizarlo', canvas.width / 2, canvas.height / 2)
      return
    }

    // ── segmentos consecutivos ────────────────────────────────────────────────
    if (points.length > 1) {
      ctx.strokeStyle = LINE_COLOR
      ctx.lineWidth = 2
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y)
      }
      ctx.stroke()
    }

    // ── puntos ────────────────────────────────────────────────────────────────
    ctx.fillStyle = POINT_COLOR
    for (const p of points) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // ── etiqueta primer punto ─────────────────────────────────────────────────
    ctx.fillStyle = 'rgba(251,191,36,0.85)'
    ctx.font = 'bold 11px ui-sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText('start', points[0].x + 7, points[0].y - 5)
  }, [points])

  return (
    <canvas
      id="blueprintCanvas"
      ref={ref}
      width={width}
      height={height}
      style={{
        background: BG_COLOR,
        border: '1px solid #334155',
        borderRadius: 12,
        width: '100%',
        maxWidth: width,
        display: 'block',
      }}
      aria-label="Lienzo del plano"
    />
  )
}
