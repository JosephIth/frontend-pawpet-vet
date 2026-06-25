import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PatientList from './pages/PatientList'
import PatientDetail from './pages/PatientDetail'
import MedicalHistory from './pages/MedicalHistory'
import HospitalizationList from './pages/HospitalizationList'
import HospitalizationDetail from './pages/HospitalizationDetail'
import MedicationTracking from './pages/MedicationTracking'
import StockManagement from './pages/StockManagement'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patients"
            element={
              <ProtectedRoute>
                <PatientList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patients/:id"
            element={
              <ProtectedRoute>
                <PatientDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/patients/:id/medical-history"
            element={
              <ProtectedRoute>
                <MedicalHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospitalizations"
            element={
              <ProtectedRoute>
                <HospitalizationList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospitalizations/:id"
            element={
              <ProtectedRoute>
                <HospitalizationDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospitalizations/:id/medications"
            element={
              <ProtectedRoute>
                <MedicationTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/stock"
            element={
              <ProtectedRoute>
                <StockManagement />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
