import axios from 'axios'

/**
 * Central Axios instance for the future Laravel REST API.
 * Set VITE_API_BASE_URL in a local .env file, e.g.
 * VITE_API_BASE_URL=http://localhost:8000/api
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  try {
    const token = window.localStorage.getItem('woodora.auth.token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch {
    // Ignore storage access errors.
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.'
    return Promise.reject(Object.assign(error, { userMessage: message }))
  },
)

export default api
