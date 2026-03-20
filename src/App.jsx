import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import BlueprintsPage from './pages/BlueprintsPage.jsx'
import BlueprintDetailPage from './pages/BlueprintDetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFound from './pages/NotFound.jsx'
import authService from './services/authService.js'

export default function App() {
  const navigate = useNavigate()
  const isLoggedIn = authService.isLoggedIn()

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  return (
    <div className="container">
      <header>
        <h1 style={{ margin: 0, fontSize: '1.2rem' }}>
          ECI – Blueprints React Lab
        </h1>
        <nav>
          <NavLink to="/" end>Blueprints</NavLink>
          {isLoggedIn ? (
            <button
              className="btn"
              style={{ marginLeft: 8 }}
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<BlueprintsPage />} />
        <Route path="/blueprints/:author/:name" element={<BlueprintDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
