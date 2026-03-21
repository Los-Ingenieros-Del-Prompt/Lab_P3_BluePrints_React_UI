import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'
import BlueprintsPage from '../src/pages/BlueprintsPage.jsx'

// ── Mock de los thunks para no requerir backend ───────────────────────────────
vi.mock('../src/features/blueprints/blueprintsSlice.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    fetchAuthors: () => ({ type: 'blueprints/fetchAuthors' }),
    fetchByAuthor: (author) => ({ type: 'blueprints/fetchByAuthor', payload: author }),
    fetchBlueprint: (payload) => ({ type: 'blueprints/fetchBlueprint', payload }),
    createBlueprint: (payload) => ({ type: 'blueprints/createBlueprint', payload }),
  }
})

// ── Helper: crea store con estado precargado ──────────────────────────────────
function makeStore(preloaded = {}) {
  const slice = createSlice({
    name: 'blueprints',
    initialState: {
      authors: [],
      byAuthor: {},
      current: null,
      status: 'idle',
      authorStatus: 'idle',
      createStatus: 'idle',
      error: null,
      ...preloaded,
    },
    reducers: {},
  })
  return configureStore({ reducer: { blueprints: slice.reducer } })
}

function renderPage(preloaded = {}) {
  const store = makeStore(preloaded)
  const spy = vi.spyOn(store, 'dispatch')
  render(
    <Provider store={store}>
      <MemoryRouter>
        <BlueprintsPage />
      </MemoryRouter>
    </Provider>,
  )
  return { store, spy }
}

describe('BlueprintsPage – render', () => {
  it('muestra el input de autor y el botón Get blueprints', () => {
    renderPage()
    expect(screen.getByPlaceholderText(/Author/i)).toBeInTheDocument()
    expect(screen.getByText(/Get blueprints/i)).toBeInTheDocument()
  })

  it('muestra el canvas en la página', () => {
    renderPage()
    expect(document.querySelector('canvas')).toBeInTheDocument()
  })

  it('muestra "Plano actual: —" cuando no hay plano seleccionado', () => {
    renderPage()
    expect(screen.getByText(/Plano actual/i)).toBeInTheDocument()
    expect(screen.getByText(/—/)).toBeInTheDocument()
  })
})

describe('BlueprintsPage – interacción', () => {
  it('despacha fetchByAuthor con el autor ingresado al hacer click', () => {
    const { spy } = renderPage()
    fireEvent.change(screen.getByPlaceholderText(/Author/i), {
      target: { value: 'john' },
    })
    fireEvent.click(screen.getByText(/Get blueprints/i))
    expect(spy).toHaveBeenCalledWith({ type: 'blueprints/fetchByAuthor', payload: 'john' })
  })

  it('despacha fetchByAuthor al presionar Enter en el input', () => {
    const { spy } = renderPage()
    const input = screen.getByPlaceholderText(/Author/i)
    fireEvent.change(input, { target: { value: 'jane' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(spy).toHaveBeenCalledWith({ type: 'blueprints/fetchByAuthor', payload: 'jane' })
  })

  it('no despacha fetchByAuthor si el input está vacío', () => {
    const { spy } = renderPage()
    fireEvent.click(screen.getByText(/Get blueprints/i))
    const calls = spy.mock.calls.filter((c) => c[0]?.type === 'blueprints/fetchByAuthor')
    expect(calls).toHaveLength(0)
  })
})

describe('BlueprintsPage – con datos precargados', () => {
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

  it('muestra la tabla con los blueprints del autor', () => {
    renderPage({ byAuthor: { john: items }, authorStatus: 'succeeded' })
    // Simular que el usuario ya buscó 'john'
    fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'john' } })
    fireEvent.click(screen.getByText(/Get blueprints/i))
    // La tabla aparece porque byAuthor['john'] existe
    expect(screen.getByText('house')).toBeInTheDocument()
    expect(screen.getByText('garage')).toBeInTheDocument()
  })

  it('muestra el total de puntos correctamente', () => {
    renderPage({ byAuthor: { john: items }, authorStatus: 'succeeded' })
    fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'john' } })
    fireEvent.click(screen.getByText(/Get blueprints/i))
    // 2 + 1 = 3 puntos
    expect(screen.getByText(/3/)).toBeInTheDocument()
  })

  it('muestra el nombre del plano actual en el DOM (estado Redux)', () => {
    renderPage({
      current: { author: 'john', name: 'house', points: [{ x: 0, y: 0 }] },
    })
    expect(screen.getByText('house')).toBeInTheDocument()
  })

  it('despacha fetchBlueprint al hacer click en Open', () => {
    const { spy } = renderPage({ byAuthor: { john: items } })
    fireEvent.change(screen.getByPlaceholderText(/Author/i), { target: { value: 'john' } })
    fireEvent.click(screen.getByText(/Get blueprints/i))
    const openBtns = screen.getAllByText(/Open/i)
    fireEvent.click(openBtns[0])
    expect(spy).toHaveBeenCalledWith({
      type: 'blueprints/fetchBlueprint',
      payload: { author: 'john', name: 'house' },
    })
  })
})

describe('BlueprintsPage – error', () => {
  it('muestra el banner de error si hay un error en el estado', () => {
    renderPage({ error: 'No blueprints for author: nadie' })
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText(/No blueprints for author: nadie/i)).toBeInTheDocument()
  })
})
