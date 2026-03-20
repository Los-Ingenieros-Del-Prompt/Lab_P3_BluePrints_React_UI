/**
 * apirealclient.js
 * Servicio que consume la API REST real del backend de Blueprints (Lab 4).
 * Las respuestas del Lab 4 siguen el formato: { status, message, data: <payload> }
 * Este módulo desempaqueta el campo `data` antes de retornar.
 *
 * Misma interfaz que apimock.js → getAll · getByAuthor · getByAuthorAndName · create
 */
import api from './apiClient.js'

/**
 * Desempaqueta la respuesta del Lab 4.
 * Si el cuerpo tiene `.data` (ApiResponse wrapper), lo retorna.
 * Si ya es un array u objeto plano, lo retorna directamente.
 */
const unwrap = (res) => {
  const body = res.data
  // Lab 4 wraps: { status, message, data: <real payload> }
  if (body && Object.prototype.hasOwnProperty.call(body, 'data')) {
    return body.data
  }
  // Lab 5 (JWT) retorna arrays / objetos planos directamente
  return body
}

const apirealclient = {
  /** GET /blueprints → Blueprint[] */
  async getAll() {
    const res = await api.get('/blueprints')
    return unwrap(res)
  },

  /** GET /blueprints/{author} → Blueprint[] */
  async getByAuthor(author) {
  const res = await api.get(`/blueprints/author/${encodeURIComponent(author)}`)
  return unwrap(res)
  },

  /** GET /blueprints/{author}/{name} → Blueprint */
  async getByAuthorAndName(author, name) {
  // Lab 5 no tiene GET /{author}/{name}, buscamos en la lista del autor
  const items = await this.getByAuthor(author)
  const bp = items.find(
    (b) => b.name?.toLowerCase() === name.toLowerCase()
  )
  if (!bp) throw new Error(`Blueprint not found: ${author}/${name}`)
  return bp
  },

  /** POST /blueprints → Blueprint (requiere JWT con scope blueprints.write) */
  async create(payload) {
    const res = await api.post('/blueprints', payload)
    return unwrap(res)
  },
}

export default apirealclient
