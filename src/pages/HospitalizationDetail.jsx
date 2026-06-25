import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { hospitalizationService } from '../services/api'
import Navbar from '../components/Navbar'

const HospitalizationDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [monitoring, setMonitoring] = useState(null)
  const [medications, setMedications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMonitoring()
    fetchMedications()
  }, [id])

  const fetchMonitoring = async () => {
    try {
      const data = await hospitalizationService.getHospitalizationMonitoring(id)
      setMonitoring(data)
    } catch (err) {
      setError('Error al cargar el monitoreo')
      console.error('Error fetching monitoring:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchMedications = async () => {
    try {
      const data = await hospitalizationService.getMedications(id)
      setMedications(data)
    } catch (err) {
      console.error('Error fetching medications:', err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Cargando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Información de Hospitalización</h2>
            {monitoring ? (
              <div className="space-y-3">
                <div>
                  <span className="text-gray-500">ID:</span>
                  <span className="ml-2 font-medium text-gray-900">{monitoring.id || id}</span>
                </div>
                <div>
                  <span className="text-gray-500">Paciente ID:</span>
                  <span className="ml-2 font-medium text-gray-900">{monitoring.patientId}</span>
                </div>
                <div>
                  <span className="text-gray-500">Fecha Ingreso:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {monitoring.admittedAt ? new Date(monitoring.admittedAt).toLocaleString() : 'N/A'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Estado:</span>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                    monitoring.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {monitoring.status || 'ACTIVE'}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No disponible</p>
            )}
          </div>

          <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Signos Vitales</h2>
            <p className="text-gray-600">No disponible aún (requiere WebSocket)</p>
          </div>
        </div>

        <div className="mt-6 bg-white shadow-sm border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Medicamentos Aplicados</h2>
          {medications.length > 0 ? (
            <div className="space-y-3">
              {medications.map((med, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">{med.medicamentoSku || 'Medicamento'}</span>
                    <span className="text-sm text-gray-500">{med.fechaAplicacion}</span>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    <span>Dosis: {med.dosis} {med.unidadMedida}</span>
                    <span className="ml-4">Vía: {med.viaAdministracion}</span>
                  </div>
                  <div className="mt-1 text-sm text-gray-500">
                    Aplicado por: {med.aplicadoPor}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No hay medicamentos aplicados</p>
          )}
        </div>

        <div className="mt-6">
          <button
            onClick={() => navigate(`/hospitalizations/${id}/medications`)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Registrar Medicamento
          </button>
        </div>
      </main>
    </div>
  )
}

export default HospitalizationDetail
