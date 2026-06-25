import { useAuth } from '../context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/patients', label: 'Pacientes' },
    { path: '/hospitalizations', label: 'Hospitalizaciones' },
    { path: '/stock', label: 'Gestión de Stock' },
  ]

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-indigo-600">PawPet</h1>
            <span className="ml-4 text-gray-500">Portal Veterinario</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 mr-4">Dr. {user?.name || 'Veterinario'}</span>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
