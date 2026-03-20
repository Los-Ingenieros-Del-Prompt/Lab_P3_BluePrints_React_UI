/**
 * apiClient.js
 * Instancia de Axios configurada con:
 *  - Base URL apuntando al backend de Blueprints (Lab 4).
 *  - Interceptor de REQUEST: agrega el JWT si existe en localStorage.
 *  - Interceptor de RESPONSE: maneja 401 (token vencido/inválido).
 */
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 8000,
})

// ── Request interceptor: agrega Authorization si hay token ──────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ── Response interceptor: limpia token si el servidor rechaza con 401 ───────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      // Puedes redirigir a /login si tienes acceso al router aquí
    }
    return Promise.reject(err)
  },
)

export default api
