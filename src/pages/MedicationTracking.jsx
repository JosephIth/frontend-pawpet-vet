import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { hospitalizationService, inventoryService } from '../services/api'
import Navbar from '../components/Navbar'

const MedicationTracking = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [medications, setMedications] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    medicamentoSku: '',
    dosis: '',
    unidadMedida: 'mg',
    viaAdministracion: 'ORAL',
    aplicadoPor: user?.name || 'Veterinario'
  })

  useEffect(() => {
    fetchMedications()
    fetchProducts()
  }, [id])

  const fetchMedications = async () => {
    try {
      const data = await hospitalizationService.getMedications(id)
      setMedications(data)
    } catch (err) {
      console.error('Error fetching medications:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchProducts = async () => {
    try {
      const data = await inventoryService.getProducts()
      setProducts(data)
    } catch (err) {
      console.error('Error fetching products:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await hospitalizationService.addMedication(id, {
        ...formData,
        fechaAplicacion: new Date().toISOString()
      })
      setShowForm(false)
      setFormData({
        medicamentoSku: '',
        dosis: '',
        unidadMedida: 'mg',
        viaAdministracion: 'ORAL',
        aplicadoPor: user?.name || 'Veterinario'
      })
      fetchMedications()
    } catch (err) {
      console.error('Error adding medication:', err)
      alert('Error al registrar medicamento')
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
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-900">Medicamentos Aplicados</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            + Registrar Medicamento
          </button>
        </div>

        <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6 mb-6">
          {medications.length > 0 ? (
            <div className="space-y-3">
              {medications.map((med, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">{med.medicamentoSku || 'Medicamento'}</span>
                    <span className="text-sm text-gray-500">
                      {med.fechaAplicacion ? new Date(med.fechaAplicacion).toLocaleString() : 'N/A'}
                    </span>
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

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Registrar Medicamento</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medicamento</label>
                  <select
                    required
                    value={formData.medicamentoSku}
                    onChange={(e) => setFormData({...formData, medicamentoSku: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Seleccionar medicamento</option>
                    {products.map((prod) => (
                      <option key={prod.id} value={prod.sku}>{prod.name} ({prod.sku})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dosis</label>
                  <input
                    type="text"
                    required
                    value={formData.dosis}
                    onChange={(e) => setFormData({...formData, dosis: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unidad de Medida</label>
                  <select
                    value={formData.unidadMedida}
                    onChange={(e) => setFormData({...formData, unidadMedida: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="mg">mg</option>
                    <option value="ml">ml</option>
                    <option value="unidades">unidades</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vía de Administración</label>
                  <select
                    value={formData.viaAdministracion}
                    onChange={(e) => setFormData({...formData, viaAdministracion: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="ORAL">Oral</option>
                    <option value="INTRAVENOSA">Intravenosa</option>
                    <option value="INTRAMUSCULAR">Intramuscular</option>
                    <option value="SUBCUTANEA">Subcutánea</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Registrar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default MedicationTracking
