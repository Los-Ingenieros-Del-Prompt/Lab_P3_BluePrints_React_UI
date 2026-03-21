import { describe, it, expect } from 'vitest'
import reducer, {
  clearCurrent,
  clearError,
  fetchByAuthor,
  fetchBlueprint,
  createBlueprint,
} from '../src/features/blueprints/blueprintsSlice.js'

const initial = {
  authors: [],
  byAuthor: {},
  current: null,
  status: 'idle',
  authorStatus: 'idle',
  createStatus: 'idle',
  error: null,
}

describe('blueprintsSlice – reducers', () => {
  it('inicializa con estado vacío', () => {
    const state = reducer(undefined, { type: '@@INIT' })
    expect(state.authors).toEqual([])
    expect(state.current).toBeNull()
    expect(state.status).toBe('idle')
  })

  it('clearCurrent pone current en null', () => {
    const state = reducer(
      { ...initial, current: { name: 'test', author: 'a', points: [] } },
      clearCurrent(),
    )
    expect(state.current).toBeNull()
  })

  it('clearError limpia el error', () => {
    const state = reducer({ ...initial, error: 'algo falló' }, clearError())
    expect(state.error).toBeNull()
  })
})

describe('blueprintsSlice – extraReducers fetchByAuthor', () => {
  it('pending pone authorStatus en loading', () => {
    const action = { type: fetchByAuthor.pending.type }
    const state = reducer(initial, action)
    expect(state.authorStatus).toBe('loading')
  })

  it('fulfilled guarda items por autor', () => {
    const items = [{ author: 'john', name: 'house', points: [{ x: 0, y: 0 }] }]
    const action = {
      type: fetchByAuthor.fulfilled.type,
      payload: { author: 'john', items },
    }
    const state = reducer(initial, action)
    expect(state.byAuthor['john']).toHaveLength(1)
    expect(state.byAuthor['john'][0].name).toBe('house')
    expect(state.authorStatus).toBe('succeeded')
  })

  it('rejected pone authorStatus en failed y guarda error', () => {
    const action = {
      type: fetchByAuthor.rejected.type,
      error: { message: 'No blueprints for author: nobody' },
    }
    const state = reducer(initial, action)
    expect(state.authorStatus).toBe('failed')
    expect(state.error).toBe('No blueprints for author: nobody')
  })
})

describe('blueprintsSlice – extraReducers fetchBlueprint', () => {
  it('fulfilled actualiza current', () => {
    const bp = { author: 'jane', name: 'garden', points: [{ x: 1, y: 2 }] }
    const action = { type: fetchBlueprint.fulfilled.type, payload: bp }
    const state = reducer(initial, action)
    expect(state.current).toEqual(bp)
  })
})

describe('blueprintsSlice – extraReducers createBlueprint', () => {
  it('pending pone createStatus en loading', () => {
    const state = reducer(initial, { type: createBlueprint.pending.type })
    expect(state.createStatus).toBe('loading')
  })

  it('fulfilled agrega el blueprint al byAuthor existente', () => {
    const base = {
      ...initial,
      byAuthor: { john: [{ author: 'john', name: 'house', points: [] }] },
    }
    const newBp = { author: 'john', name: 'garage', points: [] }
    const state = reducer(base, { type: createBlueprint.fulfilled.type, payload: newBp })
    expect(state.byAuthor['john']).toHaveLength(2)
    expect(state.createStatus).toBe('succeeded')
  })

  it('fulfilled crea el array si el autor no existía', () => {
    const newBp = { author: 'nuevo', name: 'plano1', points: [] }
    const state = reducer(initial, { type: createBlueprint.fulfilled.type, payload: newBp })
    expect(state.byAuthor['nuevo']).toHaveLength(1)
  })
})
