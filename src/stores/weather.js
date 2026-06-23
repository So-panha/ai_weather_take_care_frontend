import { defineStore } from 'pinia'
import api from '../services/api'

export const useWeatherStore = defineStore('weather', {
  state: () => ({
    currentCity: 'Phnom Penh',
    currentWeather: null,
    hourly: [],
    weekly: [],
    loading: false,
    forecastLoading: false,
    error: null,
    forecastError: null
  }),

  getters: {
    temp: (state) => state.currentWeather ? Math.round(state.currentWeather.main?.temp ?? 20) : 20,
    condition: (state) => state.currentWeather?.weather?.[0]?.description ?? 'Clear',
    conditionMain: (state) => state.currentWeather?.weather?.[0]?.main ?? 'Clear',
    humidity: (state) => state.currentWeather?.main?.humidity ?? 0,
    windSpeed: (state) => state.currentWeather?.wind?.speed ?? 0,
    feelsLike: (state) => state.currentWeather ? Math.round(state.currentWeather.main?.feels_like ?? 20) : 20,
  },

  actions: {
    async fetchWeather(city = null) {
      const targetCity = city || this.currentCity
      this.loading = true
      this.error = null
      try {
        const res = await api.get(`/weather/?city=${encodeURIComponent(targetCity)}`)
        this.currentWeather = res.data
        this.currentCity = targetCity
      } catch (err) {
        this.error = err.response?.data?.detail || 'Failed to fetch weather data'
      } finally {
        this.loading = false
      }
    },

    async fetchForecast(city = null) {
      const targetCity = city || this.currentCity
      this.forecastLoading = true
      this.forecastError = null
      try {
        const res = await api.get('/weather/forecast', { params: { city: targetCity } })
        this.hourly = res.data.hourly || []
        this.weekly = res.data.weekly || []
      } catch (err) {
        const detail = err.response?.data?.detail || err.message || 'Forecast fetch failed'
        console.error('[WeatherStore] fetchForecast error:', detail)
        this.forecastError = detail
        // Only use fallback if we have current weather loaded
        if (this.currentWeather) {
          this.buildForecastFromCurrent()
        }
      } finally {
        this.forecastLoading = false
      }
    },

    // Offline fallback only — used when forecast API fails
    buildForecastFromCurrent() {
      if (!this.currentWeather) return
      const baseTemp = this.temp
      const emoji = this.conditionMain === 'Rain' ? '🌧️' : this.conditionMain === 'Clouds' ? '⛅' : '☀️'

      this.hourly = ['Now', '3AM', '6AM', '9AM', '12PM', '3PM'].map((t, i) => ({
        time: t,
        icon: emoji,
        temp: baseTemp + Math.round((Math.random() - 0.5) * 4),
        rainChance: this.conditionMain === 'Rain' ? 70 + i * 2 : 10,
        condition: this.conditionMain
      }))

      this.weekly = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => ({
        day,
        icon: emoji,
        high: baseTemp + i,
        low: baseTemp - 3 + i,
        rainChance: 10,
        condition: this.conditionMain
      }))
    }
  }
})
