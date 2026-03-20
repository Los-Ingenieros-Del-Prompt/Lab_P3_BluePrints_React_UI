/**
 * apimock.js
 * Servicio de datos en memoria que simula la API REST de Blueprints (Lab 4).
 * Misma interfaz que apirealclient.js → getAll · getByAuthor · getByAuthorAndName · create
 */

// ── Datos de prueba (misma estructura que devuelve el backend Lab 4) ─────────
let mockData = [
  {
    author: 'john',
    name: 'house',
    points: [
      { x: 20, y: 20 },
      { x: 180, y: 20 },
      { x: 180, y: 160 },
      { x: 20, y: 160 },
      { x: 20, y: 20 },
      { x: 100, y: 20 },
      { x: 100, y: 80 },
    ],
  },
  {
    author: 'john',
    name: 'garage',
    points: [
      { x: 30, y: 30 },
      { x: 200, y: 30 },
      { x: 200, y: 130 },
      { x: 30, y: 130 },
      { x: 30, y: 30 },
    ],
  },
  {
    author: 'jane',
    name: 'garden',
    points: [
      { x: 10, y: 80 },
      { x: 60, y: 30 },
      { x: 120, y: 30 },
      { x: 170, y: 80 },
      { x: 140, y: 150 },
      { x: 40, y: 150 },
      { x: 10, y: 80 },
    ],
  },
  {
    author: 'jane',
    name: 'office',
    points: [
      { x: 50, y: 50 },
      { x: 250, y: 50 },
      { x: 250, y: 200 },
      { x: 50, y: 200 },
      { x: 50, y: 50 },
      { x: 150, y: 50 },
      { x: 150, y: 120 },
      { x: 250, y: 120 },
    ],
  },
  {
    author: 'carlos',
    name: 'tower',
    points: [
      { x: 80, y: 10 },
      { x: 150, y: 10 },
      { x: 150, y: 300 },
      { x: 80, y: 300 },
      { x: 80, y: 10 },
      { x: 80, y: 100 },
      { x: 150, y: 100 },
    ],
  },
]

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

const apimock = {
  /** Retorna todos los blueprints */
  async getAll() {
    await delay()
    return [...mockData]
  },

  /** Retorna los blueprints de un autor */
  async getByAuthor(author) {
    await delay()
    const result = mockData.filter((b) => b.author.toLowerCase() === author.toLowerCase())
    if (!result.length) throw new Error(`No blueprints for author: ${author}`)
    return result
  },

  /** Retorna un blueprint específico por autor y nombre */
  async getByAuthorAndName(author, name) {
    await delay()
    const bp = mockData.find(
      (b) =>
        b.author.toLowerCase() === author.toLowerCase() &&
        b.name.toLowerCase() === name.toLowerCase(),
    )
    if (!bp) throw new Error(`Blueprint not found: ${author}/${name}`)
    return { ...bp }
  },

  /** Crea un nuevo blueprint y lo agrega al store en memoria */
  async create(payload) {
    await delay()
    const exists = mockData.some(
      (b) =>
        b.author.toLowerCase() === payload.author.toLowerCase() &&
        b.name.toLowerCase() === payload.name.toLowerCase(),
    )
    if (exists) throw new Error(`Blueprint already exists: ${payload.author}/${payload.name}`)
    const bp = { author: payload.author, name: payload.name, points: payload.points || [] }
    mockData.push(bp)
    return { ...bp }
  },
}

export default apimock
