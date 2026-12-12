import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('towelguard_token')
    if (!token) {
      setLoading(false)
      return
    }
    api.get('/me')
      .then((res) => setUser(res.data.data))
      .catch(() => localStorage.removeItem('towelguard_token'))
      .finally(() => setLoading(false))
  }, [])

  async function login(email, password) {
    const res = await api.post('/login', { email, password })
    const { user, token } = res.data.data
    localStorage.setItem('towelguard_token', token)
    setUser(user)
    return user
  }

  async function logout() {
    await api.post('/logout').catch(() => {})
    localStorage.removeItem('towelguard_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
