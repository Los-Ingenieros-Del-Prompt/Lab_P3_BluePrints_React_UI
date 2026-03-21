/**
 * authService.js
 * Servicio de autenticación – consume el endpoint JWT del Lab 5.
 * POST /auth/login → { access_token, token_type, expires_in }
 *
 * Separado de blueprintsService para mantener responsabilidades claras.
 */
import axios from 'axios'

const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_BASE_URL || 'http://localhost:8080',
  timeout: 8000,
})

const authService = {
  /**
   * @param {string} username
   * @param {string} password
   * @returns {{ token: string, expiresIn: number }}
   */
  async login(username, password) {
    const { data } = await authApi.post('/auth/login', { username, password })
    // Lab 5 devuelve access_token; Lab 4 podría devolver token – soportamos ambos
    const token = data.access_token || data.token
    if (!token) throw new Error('No token in response')
    return { token, expiresIn: data.expires_in ?? 3600 }
  },

  logout() {
    localStorage.removeItem('token')
  },

  isLoggedIn() {
    return Boolean(localStorage.getItem('token'))
  },
}

export default authService
