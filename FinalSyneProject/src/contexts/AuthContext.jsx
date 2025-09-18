import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth data
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // For demo purposes, skip API call and go directly to mock authentication
    console.log('Login attempt:', { email, password })
    
    // Check stored users first
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    console.log('Stored users:', storedUsers)
    
    const foundUser = storedUsers.find(user => user.email === email && user.password === password)
    console.log('Found user:', foundUser)
    
    if (foundUser) {
      const userData = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role,
        avatar: null
      }
      
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', 'mock-token')
      console.log('Login successful for registered user')
      return { success: true }
    }
    
    // Check for demo admin user
    if (email === 'admin@insurance.com' && password === 'password') {
      const mockUser = {
        id: 1,
        email: email,
        name: 'Admin User',
        role: 'admin',
        avatar: null
      }
      
      setUser(mockUser)
      setIsAuthenticated(true)
      localStorage.setItem('user', JSON.stringify(mockUser))
      localStorage.setItem('token', 'mock-token')
      console.log('Login successful for admin user')
      return { success: true }
    }
    
    console.log('Login failed - no matching user found')
    return { success: false, error: 'Invalid credentials' }
  }

  const register = async (userData) => {
    // For demo purposes, skip API call and go directly to mock registration
    console.log('Registration attempt:', userData)
    
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    console.log('Current stored users:', storedUsers)
    
    // Check if user already exists
    const existingUser = storedUsers.find(user => user.email === userData.email)
    if (existingUser) {
      console.log('User already exists:', existingUser)
      return { success: false, error: 'User with this email already exists' }
    }
    
    // Create new user
    const newUser = {
      id: Date.now(), // Simple ID generation
      name: userData.name,
      email: userData.email,
      password: userData.password, // In real app, this should be hashed
      phone: userData.phone,
      address: userData.address,
      role: userData.role,
      createdAt: new Date().toISOString()
    }
    
    // Store the new user
    storedUsers.push(newUser)
    localStorage.setItem('registeredUsers', JSON.stringify(storedUsers))
    
    console.log('User registered successfully:', newUser)
    console.log('Updated stored users:', JSON.parse(localStorage.getItem('registeredUsers')))
    return { success: true, message: 'Registration successful' }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
