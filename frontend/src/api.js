import axios from 'axios'

// Centralized Axios instance with base URL and auth header
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

const api = axios.create({
  baseURL: `${API_BASE}/api`,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const getAuth = () => {
  const token = localStorage.getItem('token')
  const userRaw = localStorage.getItem('user')
  let user = null
  try { user = userRaw ? JSON.parse(userRaw) : null } catch (_) { user = null }
  return { token, user }
}

export const setAuth = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export default api
