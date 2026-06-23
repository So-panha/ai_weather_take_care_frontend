import { defineStore } from 'pinia'
import api from '../services/api'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    preferences: null,
    payments: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchPreferences() {
      this.loading = true
      try {
        const res = await api.get('/settings/preferences')
        this.preferences = res.data
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to load preferences'
      } finally {
        this.loading = false
      }
    },

    async updatePreferences(prefs) {
      this.loading = true
      try {
        const res = await api.put('/settings/preferences', prefs)
        this.preferences = res.data
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to save preferences'
      } finally {
        this.loading = false
      }
    },

    async fetchPayments() {
      this.loading = true
      try {
        const res = await api.get('/settings/payments')
        this.payments = res.data
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to load payment methods'
      } finally {
        this.loading = false
      }
    },

    async addPayment(paymentData) {
      this.loading = true
      try {
        const res = await api.post('/settings/payments', paymentData)
        this.payments.push(res.data)
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to add payment method'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})
