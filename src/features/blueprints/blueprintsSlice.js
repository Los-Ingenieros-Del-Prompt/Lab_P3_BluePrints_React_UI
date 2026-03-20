/**
 * blueprintsSlice.js
 * Estado global de Blueprints con Redux Toolkit.
 *
 * Estado:
 *   authors  : string[]        – lista de autores únicos
 *   byAuthor : { [author]: Blueprint[] }
 *   current  : Blueprint | null – plano abierto en el canvas
 *   status   : 'idle' | 'loading' | 'succeeded' | 'failed'
 *   error    : string | null
 *
 * Thunks (async actions):
 *   fetchAuthors      – deriva autores desde getAll()
 *   fetchByAuthor     – blueprints de un autor
 *   fetchBlueprint    – un blueprint concreto (para el canvas)
 *   createBlueprint   – POST nuevo blueprint (requiere JWT)
 */
import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit'
import blueprintsService from '../../services/blueprintsService.js'

// ── Thunks ────────────────────────────────────────────────────────────────────

export const fetchAuthors = createAsyncThunk('blueprints/fetchAuthors', async () => {
  const all = await blueprintsService.getAll()
  return [...new Set(all.map((bp) => bp.author))]
})

export const fetchByAuthor = createAsyncThunk('blueprints/fetchByAuthor', async (author) => {
  const items = await blueprintsService.getByAuthor(author)
  return { author, items }
})

export const fetchBlueprint = createAsyncThunk(
  'blueprints/fetchBlueprint',
  async ({ author, name }) => {
    const bp = await blueprintsService.getByAuthorAndName(author, name)
    return bp
  },
)

export const createBlueprint = createAsyncThunk(
  'blueprints/createBlueprint',
  async (payload, { rejectWithValue }) => {
    try {
      return await blueprintsService.create(payload)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message)
    }
  },
)

// ── Slice ─────────────────────────────────────────────────────────────────────

const initialState = {
  authors: [],
  byAuthor: {},
  current: null,
  status: 'idle',     // estado global (para fetchAuthors)
  authorStatus: 'idle', // estado de fetchByAuthor
  createStatus: 'idle',
  error: null,
}

const blueprintsSlice = createSlice({
  name: 'blueprints',
  initialState,
  reducers: {
    clearCurrent(state) {
      state.current = null
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // fetchAuthors
    builder
      .addCase(fetchAuthors.pending, (s) => { s.status = 'loading' })
      .addCase(fetchAuthors.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.authors = a.payload
      })
      .addCase(fetchAuthors.rejected, (s, a) => {
        s.status = 'failed'
        s.error = a.error.message
      })

    // fetchByAuthor
    builder
      .addCase(fetchByAuthor.pending, (s) => { s.authorStatus = 'loading' })
      .addCase(fetchByAuthor.fulfilled, (s, a) => {
        s.authorStatus = 'succeeded'
        s.byAuthor[a.payload.author] = a.payload.items
      })
      .addCase(fetchByAuthor.rejected, (s, a) => {
        s.authorStatus = 'failed'
        s.error = a.error.message
      })

    // fetchBlueprint
    builder
      .addCase(fetchBlueprint.fulfilled, (s, a) => { s.current = a.payload })
      .addCase(fetchBlueprint.rejected, (s, a) => { s.error = a.error.message })

    // createBlueprint
    builder
      .addCase(createBlueprint.pending, (s) => { s.createStatus = 'loading' })
      .addCase(createBlueprint.fulfilled, (s, a) => {
        s.createStatus = 'succeeded'
        const bp = a.payload
        if (s.byAuthor[bp.author]) {
          s.byAuthor[bp.author].push(bp)
        } else {
          s.byAuthor[bp.author] = [bp]
        }
      })
      .addCase(createBlueprint.rejected, (s, a) => {
        s.createStatus = 'failed'
        s.error = a.payload || a.error.message
      })
  },
})

export const { clearCurrent, clearError } = blueprintsSlice.actions

// ── Selectors ─────────────────────────────────────────────────────────────────

/** Todos los blueprints del autor seleccionado */
export const selectByAuthor = (author) => (state) =>
  state.blueprints.byAuthor[author] || []

/** Top-5 blueprints con más puntos de todos los autores cargados */
export const selectTop5ByPoints = createSelector(
  (state) => state.blueprints.byAuthor,
  (byAuthor) =>
    Object.values(byAuthor)
      .flat()
      .sort((a, b) => (b.points?.length || 0) - (a.points?.length || 0))
      .slice(0, 5),
)

export default blueprintsSlice.reducer
