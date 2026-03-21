import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import BlueprintList from '../src/components/BlueprintList.jsx'

const items = [
  {
    author: 'john',
    name: 'house',
    points: [
      { x: 0, y: 0 },
      { x: 10, y: 10 },
    ],
  },
  { author: 'john', name: 'garage', points: [{ x: 5, y: 5 }] },
]

describe('BlueprintList', () => {
  it('muestra mensaje vacío si no hay items', () => {
    render(<BlueprintList items={[]} onSelect={vi.fn()} />)
    expect(screen.getByText(/Sin resultados/i)).toBeInTheDocument()
  })

  it('renderiza una fila por blueprint', () => {
    render(<BlueprintList items={items} onSelect={vi.fn()} />)
    expect(screen.getByText('house')).toBeInTheDocument()
    expect(screen.getByText('garage')).toBeInTheDocument()
  })

  it('muestra la cantidad de puntos por blueprint', () => {
    render(<BlueprintList items={items} onSelect={vi.fn()} />)
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('llama onSelect con el blueprint al hacer click en Open', () => {
    const onSelect = vi.fn()
    render(<BlueprintList items={items} onSelect={onSelect} />)
    const btns = screen.getAllByText(/Open/i)
    fireEvent.click(btns[0])
    expect(onSelect).toHaveBeenCalledWith(items[0])
  })

  it('marca la fila activa con clase row-active', () => {
    const { container } = render(
      <BlueprintList items={items} onSelect={vi.fn()} currentName="house" />,
    )
    const rows = container.querySelectorAll('tr.row-active')
    expect(rows).toHaveLength(1)
  })
})
