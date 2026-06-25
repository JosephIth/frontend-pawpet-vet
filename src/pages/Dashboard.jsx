import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { patientService, hospitalizationService, inventoryService } from '../services/api'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalPatients: 0,
    activeHospitalizations: 0,
    lowStockCount: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [patients, hospitalizations, products] = await Promise.all([
        patientService.getPatients().catch(() => []),
        hospitalizationService.getActiveHospitalizations().catch(() => []),
        inventoryService.getProducts().catch(() => [])
      ])

      const lowStock = products.filter(p => p.stock < p.minStock).length

      setStats({
        totalPatients: patients.length,
        activeHospitalizations: hospitalizations.length,
        lowStockCount: lowStock
      })
    } catch (err) {
      setError('Error al cargar estadísticas')
      console.error('Error fetching stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">PawPet</h1>
              <span className="ml-4 text-gray-500">Dashboard Veterinario</span>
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">Resumen general del sistema veterinario</p>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Pacientes</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalPatients}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-2xl">
                🐕
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Hospitalizaciones Activas</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeHospitalizations}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-2xl">
                🏥
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Alertas de Stock</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.lowStockCount}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-2xl">
                ⚠️
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/patients')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Ver Pacientes
            </button>
            <button
              onClick={() => navigate('/hospitalizations')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Hospitalizaciones
            </button>
            <button
              onClick={() => navigate('/stock')}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              Gestión de Stock
            </button>
            <button
              onClick={() => navigate('/patients')}
              className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium"
            >
              Nuevo Paciente
            </button>
          </div>
        </div>

        {/* Recent Activity Placeholder */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
          <p className="text-gray-600">No hay actividad reciente para mostrar.</p>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
