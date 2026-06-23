import axios from 'axios'

// Ensure we pick up the backend URL. If not specified, default to localhost:8000
// Priority: 1. Env Variable, 2. Dev Fallback, 3. Empty (Error)
let API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000/api/v1' : '')

// Ensure trailing slash for consistent relative path joining
if (API_URL && !API_URL.endsWith('/')) {
  API_URL += '/'
}
if (!API_URL && !import.meta.env.DEV) {
  console.error('VITE_API_URL is not defined! API calls will fail.')
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Request Interceptor: Attach Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response Interceptor: Handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const path = window.location.pathname
      // Don't redirect if already on public pages
      const publicPaths = ['/', '/signin', '/signup']
      const isPublicPage = publicPaths.some(p => path === p || path.startsWith(p + '?'))
      if (!isPublicPage) {
        localStorage.removeItem('access_token')
        window.location.href = '/'
      }
    }
    return Promise.reject(error)
  }
)

export default api
