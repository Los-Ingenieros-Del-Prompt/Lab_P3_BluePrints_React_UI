/**
 * apirealclient.js
 * Servicio que consume la API REST real del backend de Blueprints (Lab 4).
 * Las respuestas del Lab 4 siguen el formato: { status, message, data: <payload> }
 * Este módulo desempaqueta el campo `data` antes de retornar.
 *
 * Misma interfaz que apimock.js → getAll · getByAuthor · getByAuthorAndName · create
 */
import api from './apiClient.js'

const unwrap = (res) => {
  const body = res.data
  if (body && Object.prototype.hasOwnProperty.call(body, 'data')) {
    return body.data
  }
  return body
}

const apirealclient = {
  async getAll() {
    const res = await api.get('/blueprints')
    return unwrap(res)
  },

  async getByAuthor(author) {
    const res = await api.get(`/blueprints/author/${encodeURIComponent(author)}`)
    return unwrap(res)
  },

  async getByAuthorAndName(author, name) {
    const items = await this.getByAuthor(author)
    const bp = items.find((b) => b.name?.toLowerCase() === name.toLowerCase())
    if (!bp) throw new Error(`Blueprint not found: ${author}/${name}`)
    return bp
  },

  async create(payload) {
    const res = await api.post('/blueprints', payload)
    return unwrap(res)
  },
}

export default apirealclient
