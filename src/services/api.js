import axios from 'axios'

const AUTH_BASE_URL = import.meta.env.VITE_AUTH_BASE_URL || 'http://localhost:3001'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8084'

const authApi = axios.create({
  baseURL: AUTH_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Important for httpOnly cookies
})

const bffApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Important for httpOnly cookies
})

export const authService = {
  login: async (email, password) => {
    const response = await authApi.post('/api/auth/login', { email, password })
    return response.data
  },
  
  verifyToken: async (token) => {
    const response = await authApi.get('/api/auth/verify')
    return response.data
  },
  
  logout: async () => {
    const response = await authApi.post('/api/auth/logout')
    return response.data
  }
}

export const patientService = {
  getPatients: async (ownerEmail) => {
    const params = ownerEmail ? { ownerEmail } : {}
    const response = await bffApi.get('/patients', { params })
    return response.data
  },
  
  getPatientById: async (id) => {
    const response = await bffApi.get(`/patients/${id}`)
    return response.data
  },
  
  getMedicalHistory: async (patientId) => {
    const response = await bffApi.get(`/patients/${patientId}/medical-history`)
    return response.data
  },

  createPatient: async (patientData) => {
    const response = await bffApi.post('/patients', patientData)
    return response.data
  }
}

export const hospitalizationService = {
  getActiveHospitalizations: async () => {
    const response = await bffApi.get('/hospitalization/active')
    return response.data
  },
  
  getHospitalizationMonitoring: async (id) => {
    const response = await bffApi.get(`/hospitalization/${id}/monitoring`)
    return response.data
  },
  
  getMedications: async (hospitalizationId) => {
    const response = await bffApi.get(`/hospitalization/${hospitalizationId}/medications`)
    return response.data
  },
  
  addMedication: async (hospitalizationId, medicationData) => {
    const response = await bffApi.post(`/hospitalization/${hospitalizationId}/medications`, medicationData)
    return response.data
  },

  createHospitalization: async (hospitalizationData) => {
    const response = await bffApi.post('/hospitalization', hospitalizationData)
    return response.data
  },

  dischargeHospitalization: async (id) => {
    const response = await bffApi.patch(`/hospitalization/${id}/discharge`)
    return response.data
  }
}

export const inventoryService = {
  updateStock: async (productId, quantity, updateType) => {
    const response = await bffApi.patch(`/inventory/products/${productId}/stock`, null, {
      params: { quantity, updateType }
    })
    return response.data
  },
  
  getProducts: async () => {
    const response = await bffApi.get('/inventory/products')
    return response.data
  }
}
