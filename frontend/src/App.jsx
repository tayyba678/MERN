import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Providers from './pages/Providers'
import ProviderDetails from './pages/ProviderDetails'
import DashboardUser from './pages/DashboardUser'
import DashboardProvider from './pages/DashboardProvider'

// Read auth state from localStorage (simple approach)
const getAuth = () => {
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('user')
  return { token, user: user ? JSON.parse(user) : null }
}

// Guarded route that allows specific roles
const ProtectedRoute = ({ children, roles }) => {
  const { token, user } = getAuth()
  if (!token || !user) return <Navigate to="/login" replace />
  if (roles && roles.length && !roles.includes(user.role)) {
    return <Navigate to="/" replace />
  }
  return children
}

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7fafc' }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/providers/:id" element={<ProviderDetails />} />

          <Route
            path="/dashboard/customer"
            element={
              <ProtectedRoute roles={["customer"]}>
                <DashboardUser />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/provider"
            element={
              <ProtectedRoute roles={["provider"]}>
                <DashboardProvider />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}
