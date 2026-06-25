import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { hospitalizationService, patientService } from '../services/api'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const HospitalizationList = () => {
  const { user } = useAuth()
  const [hospitalizations, setHospitalizations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [patients, setPatients] = useState([])
  const [formData, setFormData] = useState({
    patientId: '',
    tutorId: '',
    reason: '',
    veterinarian: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    fetchHospitalizations()
  }, [])

  useEffect(() => {
    if (showModal) {
      loadAvailablePatients()
    }
  }, [showModal])

  const fetchHospitalizations = async () => {
    try {
      const data = await hospitalizationService.getActiveHospitalizations()
      setHospitalizations(data)
    } catch (err) {
      setError('Error al cargar hospitalizaciones')
      console.error('Error fetching hospitalizations:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await hospitalizationService.createHospitalization(formData)
      setShowModal(false)
      setFormData({ patientId: '', reason: '', veterinarian: '' })
      fetchHospitalizations()
    } catch (err) {
      setError('Error al crear hospitalización')
      console.error('Error creating hospitalization:', err)
    }
  }

  const handleDischarge = async (id) => {
    if (!window.confirm('¿Está seguro de dar de alta a este paciente?')) return
    try {
      await hospitalizationService.dischargeHospitalization(id)
      fetchHospitalizations()
    } catch (err) {
      setError('Error al dar de alta')
      console.error('Error discharging patient:', err)
    }
  }

  const loadAvailablePatients = async () => {
    try {
      const allPatients = await patientService.getPatients()
      const hospitalizedPatientIds = hospitalizations.map(h => h.patientId)
      const availablePatients = allPatients.filter(p => !hospitalizedPatientIds.includes(p.id))
      setPatients(availablePatients)
    } catch (err) {
      console.error('Error loading patients:', err)
    }
  }

  const handlePatientChange = (e) => {
    const selectedPatientId = e.target.value
    const selectedPatient = patients.find(p => p.id == selectedPatientId)
    setFormData({
      ...formData,
      patientId: selectedPatientId,
      tutorId: selectedPatient ? selectedPatient.ownerId || selectedPatientId : selectedPatientId
    })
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Hospitalizaciones Activas</h2>
            <p className="text-gray-600 mt-1">Gestión de pacientes internados</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            + Nueva Hospitalización
          </button>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paciente ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Ingreso</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {hospitalizations.map((hosp) => (
                <tr key={hosp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{hosp.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{hosp.patientId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(hosp.admittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      hosp.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {hosp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => navigate(`/hospitalizations/${hosp.id}`)}
                      className="text-indigo-600 hover:text-indigo-900 font-medium mr-4"
                    >
                      Ver Monitoreo
                    </button>
                    <button
                      onClick={() => handleDischarge(hosp.id)}
                      className="text-red-600 hover:text-red-900 font-medium"
                    >
                      Dar de Alta
                    </button>
                  </td>
                </tr>
              ))}
              {hospitalizations.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    <div className="text-4xl mb-2">🏥</div>
                    <p>No hay hospitalizaciones activas</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal de creación de hospitalización */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Nueva Hospitalización</h3>
            </div>
            <form onSubmit={handleSubmit} className="px-6 py-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paciente
                </label>
                <select
                  required
                  value={formData.patientId}
                  onChange={handlePatientChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Seleccione un paciente</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} - {patient.species} ({patient.breed})
                    </option>
                  ))}
                </select>
                {patients.length === 0 && (
                  <p className="mt-2 text-sm text-yellow-600">
                    No hay pacientes disponibles para hospitalizar
                  </p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motivo de Ingreso
                </label>
                <textarea
                  required
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Veterinario Responsable
                </label>
                <input
                  type="text"
                  required
                  value={formData.veterinarian}
                  onChange={(e) => setFormData({...formData, veterinarian: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Crear Hospitalización
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default HospitalizationList
