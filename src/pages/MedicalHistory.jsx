import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { patientService } from '../services/api'
import Navbar from '../components/Navbar'

const MedicalHistory = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [medicalHistory, setMedicalHistory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMedicalHistory()
  }, [id])

  const fetchMedicalHistory = async () => {
    try {
      const data = await patientService.getMedicalHistory(id)
      setMedicalHistory(data)
    } catch (err) {
      setError('Error al cargar el historial médico')
      console.error('Error fetching medical history:', err)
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-indigo-600 hover:text-indigo-900 font-medium"
          >
            ← Volver
          </button>
        </div>

        <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Historial Médico</h2>
          
          {medicalHistory && medicalHistory.records ? (
            <div className="space-y-4">
              {medicalHistory.records.map((record, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{record.diagnosis || 'Consulta'}</h3>
                    <span className="text-sm text-gray-500">{record.date}</span>
                  </div>
                  <p className="text-gray-700 mb-2">{record.notes || 'Sin notas adicionales'}</p>
                  {record.medications && record.medications.length > 0 && (
                    <div className="mt-3">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Medicamentos:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {record.medications.map((med, medIndex) => (
                          <li key={medIndex}>{med.name} - {med.dosage}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No hay registros médicos disponibles</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default MedicalHistory
