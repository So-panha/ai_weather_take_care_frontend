import { defineStore } from 'pinia'
import api from '../services/api'
import router from '../router'
import { signInWithGoogle } from '../services/google-auth'

/**
 * Parse FastAPI error responses — handles both:
 *   400/401: { detail: "Some message" }
 *   422:     { detail: [ { msg: "String should have at least 8 characters", loc: [...] } ] }
 */
function parseApiError(err, fallback = 'An error occurred') {
  const detail = err.response?.data?.detail
  if (!detail) return fallback
  if (Array.isArray(detail)) {
    // 422 validation error — show the first field error message
    return detail.map(e => e.msg).join(', ')
  }
  return detail
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('access_token') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        // FastAPI OAuth2PasswordRequestForm requires URL-encoded form data typically, 
        // but let's assume the auth endpoint might support JSON for custom routes.
        // Wait, standard FastAPI `OAuth2PasswordRequestForm` needs `multipart/form-data` or `application/x-www-form-urlencoded`.
        // Let's use URLSearchParams.
        const params = new URLSearchParams()
        params.append('username', email)
        params.append('password', password)

        const response = await api.post('/auth/login', params, {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })

        this.token = response.data.access_token
        localStorage.setItem('access_token', this.token)

        // Fetch user info
        await this.fetchUser()

        router.push('/home')
      } catch (err) {
        this.error = parseApiError(err, 'Login failed')
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchUser() {
      try {
        const response = await api.get('/users/me')
        this.user = response.data
      } catch (err) {
        // Silently clear auth state — the router guard or 401 interceptor handles redirect
        this.user = null
        this.token = null
        localStorage.removeItem('access_token')
      }
    },

    async googleLogin() {
      this.loading = true
      this.error = null
      try {
        // 1. Get ID token from Google's OAuth2 popup
        const googleIdToken = await signInWithGoogle()

        // 2. Send to our backend to verify and create/login the user
        const response = await api.post('/auth/google', { token: googleIdToken })

        this.token = response.data.access_token
        localStorage.setItem('access_token', this.token)

        // 3. Fetch user info
        await this.fetchUser()
        router.push('/home')
      } catch (err) {
        this.error = err.message || err.response?.data?.detail || 'Google login failed'
        throw err
      } finally {
        this.loading = false
      }
    },

    async register(email, username, password) {
      this.loading = true
      this.error = null
      try {
        // Step 1: Register — throws on duplicate email (400) or validation errors
        await api.post('/auth/register', { email, username, password })
      } catch (err) {
        // Registration failed (e.g. "User with this email already exists." or validation errors)
        this.error = parseApiError(err, 'Registration failed')
        this.loading = false
        throw err
      }

      // Step 2: Auto-login after successful registration
      try {
        await this.login(email, password)
      } catch (err) {
        this.error = 'Account created, but login failed. Please sign in manually.'
        this.loading = false
        throw err
      }

      this.loading = false
    },

    async updateProfile(updates) {
      try {
        const response = await api.put('/users/me', updates)
        this.user = response.data
      } catch (err) {
        console.warn('Profile update failed:', err)
        throw err
      }
    },

    async uploadAvatar(file) {
      try {
        const formData = new FormData()
        formData.append('file', file)
        const response = await api.post('/users/me/avatar', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        this.user = response.data
        return response.data
      } catch (err) {
        console.warn('Avatar upload failed:', err)
        throw err
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('access_token')
      router.push('/signin')
    }
  }
})
