import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import BlueprintCanvas from '../src/components/BlueprintCanvas.jsx'

describe('BlueprintCanvas', () => {
  it('renderiza un elemento canvas en el DOM', () => {
    const { container } = render(<BlueprintCanvas />)
    expect(container.querySelector('canvas')).toBeInTheDocument()
  })

  it('llama getContext al montar', () => {
    const spy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext')
    render(
      <BlueprintCanvas
        points={[
          { x: 10, y: 10 },
          { x: 50, y: 60 },
        ]}
      />,
    )
    expect(spy).toHaveBeenCalledWith('2d')
    spy.mockRestore()
  })

  it('tiene id="blueprintCanvas"', () => {
    const { container } = render(<BlueprintCanvas />)
    expect(container.querySelector('#blueprintCanvas')).toBeInTheDocument()
  })

  it('acepta dimensiones personalizadas', () => {
    const { container } = render(<BlueprintCanvas width={300} height={200} />)
    const canvas = container.querySelector('canvas')
    expect(canvas.getAttribute('width')).toBe('300')
    expect(canvas.getAttribute('height')).toBe('200')
  })

  it('dibuja cuando recibe puntos (llama lineTo)', () => {
    const ctx = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      fillText: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      textAlign: 'left',
      lineJoin: '',
    }
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)
    render(
      <BlueprintCanvas
        points={[
          { x: 10, y: 10 },
          { x: 50, y: 60 },
          { x: 100, y: 20 },
        ]}
      />,
    )
    expect(ctx.moveTo).toHaveBeenCalledWith(10, 10)
    expect(ctx.lineTo).toHaveBeenCalled()
    vi.restoreAllMocks()
  })

  it('no inicia el path del plano si solo hay un punto', () => {
    const ctx = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      fillText: vi.fn(),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      textAlign: 'left',
      lineJoin: '',
    }
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)
    render(<BlueprintCanvas points={[{ x: 10, y: 10 }]} />)
    // con 1 punto no se ejecuta el bloque de segmentos (points.length > 1)
    // así que moveTo(10, 10) — el punto del blueprint — NO debe ser llamado
    const blueprintMoveToCall = ctx.moveTo.mock.calls.find(([x, y]) => x === 10 && y === 10)
    expect(blueprintMoveToCall).toBeUndefined()
    vi.restoreAllMocks()
  })
})
