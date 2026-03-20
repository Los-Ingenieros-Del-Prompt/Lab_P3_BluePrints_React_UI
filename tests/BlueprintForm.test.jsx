import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import BlueprintForm from '../src/components/BlueprintForm.jsx'

describe('BlueprintForm', () => {
  it('renderiza los campos Autor, Nombre y Puntos', () => {
    render(<BlueprintForm onSubmit={vi.fn()} />)
    expect(screen.getByLabelText(/Autor/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Nombre/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Puntos/i)).toBeInTheDocument()
  })

  it('llama onSubmit con los valores correctos', () => {
    const onSubmit = vi.fn()
    render(<BlueprintForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText(/Autor/i), { target: { value: 'john' } })
    fireEvent.change(screen.getByLabelText(/Nombre/i), { target: { value: 'house' } })
    fireEvent.change(screen.getByLabelText(/Puntos/i), {
      target: { value: '[{"x":1,"y":2}]' },
    })
    fireEvent.submit(screen.getByRole('form'))

    expect(onSubmit).toHaveBeenCalledWith({
      author: 'john',
      name: 'house',
      points: [{ x: 1, y: 2 }],
    })
  })

  it('muestra error si el JSON de puntos es inválido', () => {
    render(<BlueprintForm onSubmit={vi.fn()} />)
    fireEvent.change(screen.getByLabelText(/Puntos/i), {
      target: { value: 'INVALID JSON' },
    })
    fireEvent.submit(screen.getByRole('form'))
    expect(screen.getByText(/JSON de puntos inválido/i)).toBeInTheDocument()
  })

  it('muestra error si el JSON no es un arreglo', () => {
    render(<BlueprintForm onSubmit={vi.fn()} />)
    fireEvent.change(screen.getByLabelText(/Puntos/i), {
      target: { value: '{"x":1,"y":2}' },
    })
    fireEvent.submit(screen.getByRole('form'))
    expect(screen.getByText(/JSON de puntos inválido/i)).toBeInTheDocument()
  })

  it('no llama onSubmit si el JSON es inválido', () => {
    const onSubmit = vi.fn()
    render(<BlueprintForm onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText(/Puntos/i), { target: { value: 'bad' } })
    fireEvent.submit(screen.getByRole('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('deshabilita el botón cuando loading=true', () => {
    render(<BlueprintForm onSubmit={vi.fn()} loading={true} />)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
