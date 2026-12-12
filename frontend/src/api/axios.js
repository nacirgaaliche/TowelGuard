import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    Accept: 'application/json',
  },
})

// Injecte le token à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('towelguard_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Normalise les réponses et les erreurs (format backend { success, message, data })
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('towelguard_token')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }

    const normalized = {
      status: error.response?.status ?? 0,
      message: error.response?.data?.message ?? 'Impossible de contacter le serveur.',
      errors: error.response?.data?.errors ?? null,
    }

    return Promise.reject(normalized)
  }
)

export default api
