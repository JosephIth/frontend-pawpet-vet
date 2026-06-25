import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simplemente cargar sin verificar para evitar errores de CORS/token
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password)
      if (response.success && response.data.user.role === 'VET') {
        setUser(response.data.user)
        return { success: true }
      } else {
        return { success: false, message: 'Solo usuarios con rol VET pueden acceder' }
      }
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Error al iniciar sesión' }
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      // Ignorar errores de logout (sesión ya cerrada o servidor no disponible)
      console.warn('Logout warning (non-critical):', error.message)
    }
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
