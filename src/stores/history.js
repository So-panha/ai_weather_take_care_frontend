import { defineStore } from 'pinia'
import api from '../services/api'

export const useHistoryStore = defineStore('history', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  getters: {
    // Returns items grouped as { TODAY: [...], YESTERDAY: [...], OLDER: [...] }
    grouped: (state) => {
      const today = new Date()
      const yesterday = new Date(today)
      yesterday.setDate(today.getDate() - 1)

      const toDateStr = (d) => new Date(d).toDateString()

      const groups = {}
      for (const item of state.items) {
        const d = toDateStr(item.timestamp)
        const label =
          d === toDateStr(today) ? 'TODAY' :
          d === toDateStr(yesterday) ? 'YESTERDAY' : 'OLDER'
        if (!groups[label]) groups[label] = []
        groups[label].push(item)
      }

      // Return ordered array of { group, items }
      return Object.entries(groups).map(([group, items]) => ({ group, items }))
    }
  },

  actions: {
    async fetchHistory() {
      this.loading = true
      try {
        const res = await api.get('/history/')
        this.items = res.data
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to load history'
      } finally {
        this.loading = false
      }
    },

    async addEntry(entry) {
      try {
        const res = await api.post('/history/', entry)
        this.items.unshift(res.data)
      } catch (err) {
        console.warn('Could not persist history entry:', err)
      }
    }
  }
})
