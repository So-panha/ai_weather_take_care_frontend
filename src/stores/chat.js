import { defineStore } from 'pinia'
import api from '../services/api'
import { useHistoryStore } from './history'

export const useChatStore = defineStore('chat', {
  state: () => ({
    messages: [],   // { role: 'user' | 'ai', text: String, widget: Object|null }
    loading: false,
    error: null
  }),

  actions: {
    async sendMessage(prompt, weatherData = null) {
      if (!prompt.trim()) return

      // Append user message immediately
      this.messages.push({ role: 'user', text: prompt, widget: null })
      this.loading = true
      this.error = null

      try {
        // Call the /ai/chat endpoint with the user's message + live weather context
        const payload = {
          message: prompt,
          weather_data: weatherData || null
        }
        const res = await api.post('/ai/chat', payload)
        const aiText = res.data.reply

        // Append AI response
        this.messages.push({ role: 'ai', text: aiText, widget: weatherData ? {
          temp: Math.round(weatherData.main?.temp ?? 0),
          condition: weatherData.weather?.[0]?.description ?? '',
          icon: weatherData.weather?.[0]?.main === 'Rain' ? '🌧️' : '☀️'
        } : null })

        // Step 2: Persist to history
        const historyStore = useHistoryStore()
        await historyStore.addEntry({
          title: prompt.slice(0, 50),
          text: aiText.slice(0, 200),
          tags: ['#AI', '#WEATHER'],
          icon: '✨'
        })

      } catch (err) {
        this.error = err.response?.data?.detail || 'AI request failed'
        this.messages.push({
          role: 'ai',
          text: 'Sorry, I could not process your request right now. Please try again.',
          widget: null
        })
      } finally {
        this.loading = false
      }
    },

    clearChat() {
      this.messages = []
    }
  }
})
