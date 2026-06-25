import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { patientService } from '../services/api'
import Navbar from '../components/Navbar'

const PatientDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchPatient()
  }, [id])

  const fetchPatient = async () => {
    try {
      const data = await patientService.getPatientById(id)
      setPatient(data)
    } catch (err) {
      setError('Error al cargar el paciente')
      console.error('Error fetching patient:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Cargando...</div>
      </div>
    )
  }

  if (error || !patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">{error || 'Paciente no encontrado'}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/patients')}
            className="text-indigo-600 hover:text-indigo-900 font-medium"
          >
            ← Volver a Pacientes
          </button>
        </div>

        <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{patient.name}</h2>
              <p className="text-gray-600 mt-1">Información del paciente</p>
            </div>
            <div className="text-6xl">🐕</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Especie</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.species}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Raza</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.breed}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Género</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.gender}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Peso</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.weight}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Color</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.color}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <span className="text-sm font-medium text-gray-500">Email Dueño</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">{patient.ownerEmail}</p>
            </div>
          </div>

          {patient.notes && (
            <div className="mt-6 bg-blue-50 rounded-lg p-4">
              <span className="text-sm font-medium text-blue-700">Notas</span>
              <p className="text-gray-700 mt-2">{patient.notes}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Estado Hospitalización</h3>
            <p className="text-gray-600">No disponible aún</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Última Visita</h3>
            <p className="text-gray-600">No disponible aún</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 border-l-4 border-yellow-500">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Estado General</h3>
            <p className="text-gray-600">No disponible aún</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => navigate(`/patients/${id}/medical-history`)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
          >
            📋 Ver Historial Médico
          </button>
          <button
            onClick={() => navigate('/hospitalizations')}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
          >
            🏥 Gestionar Hospitalizaciones
          </button>
        </div>
      </main>
    </div>
  )
}

export default PatientDetail
