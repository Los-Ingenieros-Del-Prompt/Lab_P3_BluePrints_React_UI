/**
 * LoginPage.jsx
 * Formulario de login. Usa authService para llamar a POST /auth/login.
 * Guarda el token JWT en localStorage. Compatible con Lab 5 (access_token).
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/authService.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { token } = await authService.login(username, password)
      localStorage.setItem('token', token)
      navigate('/')
    } catch {
      setError('Credenciales inválidas o servidor no disponible.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    authService.logout()
    setError(null)
  }

  const isLoggedIn = authService.isLoggedIn()

  return (
    <div className="card" style={{ maxWidth: 440, margin: '40px auto' }}>
      <h2 style={{ marginTop: 0 }}>Login</h2>

      {isLoggedIn && (
        <div style={{ marginBottom: 16, padding: 10, background: '#14532d', borderRadius: 8 }}>
          <p style={{ margin: 0, color: '#86efac' }}>✓ Sesión activa</p>
          <button className="btn" style={{ marginTop: 8 }} onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      )}

      <form onSubmit={submit}>
        <div className="grid cols-2">
          <div>
            <label htmlFor="login-user">Usuario</label>
            <input
              id="login-user"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="student"
              required
            />
          </div>
          <div>
            <label htmlFor="login-pass">Contraseña</label>
            <input
              id="login-pass"
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="student123"
              required
            />
          </div>
        </div>

        {error && (
          <p style={{ color: '#f87171', margin: '10px 0 0', fontSize: '0.9rem' }}>{error}</p>
        )}

        <button className="btn primary" style={{ marginTop: 16, width: '100%' }} disabled={loading}>
          {loading ? 'Autenticando…' : 'Ingresar'}
        </button>
      </form>

      <p style={{ marginTop: 12, fontSize: '0.82rem', color: '#64748b' }}>
        Usuarios de prueba (Lab 5): <strong>student</strong> / student123 ·{' '}
        <strong>assistant</strong> / assistant123
      </p>
    </div>
  )
}
