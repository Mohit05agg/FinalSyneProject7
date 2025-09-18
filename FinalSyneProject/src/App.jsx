import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import UserService from './pages/UserService'
import PolicyService from './pages/PolicyService'
import ClaimService from './pages/ClaimService'
import PaymentService from './pages/PaymentService'
import NotificationService from './pages/NotificationService'
import Login from './pages/Login'
import RoleGuard from './components/RoleGuard'
import { AuthProvider, useAuth } from './contexts/AuthContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="users" element={
            <RoleGuard allowedRoles={['admin']}>
              <UserService />
            </RoleGuard>
          } />
          <Route path="policies" element={<PolicyService />} />
          <Route path="claims" element={<ClaimService />} />
          <Route path="payments" element={
            <RoleGuard allowedRoles={['admin', 'agent']}>
              <PaymentService />
            </RoleGuard>
          } />
          <Route path="notifications" element={
            <RoleGuard allowedRoles={['admin', 'agent']}>
              <NotificationService />
            </RoleGuard>
          } />
        </Route>
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
