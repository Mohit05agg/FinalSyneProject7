import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Shield, AlertTriangle } from 'lucide-react'

const RoleGuard = ({ children, allowedRoles, fallback }) => {
  const { user } = useAuth()
  const userRole = user?.role || 'customer'

  if (!allowedRoles.includes(userRole)) {
    if (fallback) {
      return fallback
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <Shield className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Access Denied
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            You don't have permission to access this page. This area is restricted to {allowedRoles.join(', ')} users only.
          </p>
          <div className="flex items-center justify-center text-xs text-gray-400">
            <AlertTriangle className="h-4 w-4 mr-1" />
            Current role: {userRole}
          </div>
        </div>
      </div>
    )
  }

  return children
}

export default RoleGuard

