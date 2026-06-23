<script setup>
import { ref, onMounted, computed } from 'vue'
import BottomNav from '../components/BottomNav.vue'
import { useWeatherStore } from '../stores/weather'

const weatherStore = useWeatherStore()
const searchQuery = ref('')
const activeTab = ref('weekly') // 'hourly' | 'weekly'

// Card background per condition
const conditionBg = (condition) => {
  if (!condition) return 'var(--surface-form)'
  const c = condition.toLowerCase()
  if (c.includes('rain') || c.includes('drizzle')) return 'linear-gradient(135deg, #1e3a5f, #1a2f4a)'
  if (c.includes('thunder') || c.includes('storm'))  return 'linear-gradient(135deg, #1a1a2e, #16213e)'
  if (c.includes('snow'))   return 'linear-gradient(135deg, #cfe8ff, #64748b)'
  if (c.includes('cloud'))  return 'linear-gradient(135deg, #334155, #1e293b)'
  if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return 'linear-gradient(135deg, #475569, #1e293b)'
  return 'linear-gradient(135deg, #0369a1, #0c4a6e)' // clear / sunny
}

// Trigger a fresh fetch when user searches a city
const searchCity = async () => {
  const q = searchQuery.value.trim()
  if (!q) return
  await weatherStore.fetchWeather(q)
  await weatherStore.fetchForecast(q)
  searchQuery.value = ''
}

onMounted(async () => {
  // Load forecast if not already loaded
  if (!weatherStore.currentWeather) {
    await weatherStore.fetchWeather()
  }
  if (!weatherStore.hourly.length && !weatherStore.weekly.length) {
    await weatherStore.fetchForecast(weatherStore.currentCity)
  }
})
</script>

<template>
  <div class="view-forecast bg-gradient-primary">

    <div class="header">
      <h2 class="title">Forecast</h2>
    </div>

    <!-- Search box -->
    <div class="search-container">
      <div class="search-box bg-panel">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search for a city..."
          class="search-input"
          @keyup.enter="searchCity"
        />
        <button v-if="searchQuery" class="search-go" @click="searchCity">→</button>
      </div>
    </div>

    <!-- Current city card -->
    <div class="current-card" :style="{ background: conditionBg(weatherStore.conditionMain) }" v-if="weatherStore.currentWeather">
      <div class="card-left">
        <div class="current-temp">{{ weatherStore.temp }}°</div>
        <div class="hilo text-muted">H: — &nbsp; L: —</div>
        <div class="city">📍 {{ weatherStore.currentCity }}</div>
        <div class="condition-badge">{{ weatherStore.condition }}</div>
      </div>
      <div class="card-right">
        <div class="weather-icon-box shadow-glow">
          <span class="icon">
            {{ weatherStore.conditionMain === 'Rain' || weatherStore.conditionMain === 'Drizzle' ? '🌧️' :
               weatherStore.conditionMain === 'Thunderstorm' ? '⛈️' :
               weatherStore.conditionMain === 'Snow' ? '❄️' :
               weatherStore.conditionMain === 'Clouds' ? '⛅' :
               weatherStore.conditionMain === 'Mist' || weatherStore.conditionMain === 'Fog' ? '🌫️' : '☀️' }}
          </span>
        </div>
      </div>
    </div>
    <div class="current-card loading-card" v-else-if="weatherStore.loading">
      <div class="text-muted">Loading current weather...</div>
    </div>

    <!-- Tab switcher -->
    <div class="tab-row">
      <button :class="['tab-pill', activeTab === 'hourly' ? 'active' : '']" @click="activeTab = 'hourly'">Hourly (24h)</button>
      <button :class="['tab-pill', activeTab === 'weekly' ? 'active' : '']" @click="activeTab = 'weekly'">7-Day</button>
    </div>

    <!-- Forecast loading  -->
    <div v-if="weatherStore.forecastLoading" class="loading-row text-muted">Fetching forecast...</div>
    <div v-if="weatherStore.forecastError && !weatherStore.forecastLoading" class="error-row">⚠️ {{ weatherStore.forecastError }}</div>

    <!-- Hourly list -->
    <div class="forecast-list" v-if="activeTab === 'hourly'">
      <div
        v-for="(hour, i) in weatherStore.hourly"
        :key="i"
        class="hourly-row"
        :style="{ background: conditionBg(hour.condition) }"
      >
        <div class="row-time">{{ hour.time }}</div>
        <div class="row-icon">{{ hour.icon }}</div>
        <div class="row-rain text-muted">💧 {{ hour.rainChance }}%</div>
        <div class="row-temp">{{ hour.temp }}°</div>
      </div>
      <div v-if="!weatherStore.forecastLoading && !weatherStore.hourly.length" class="empty-state text-muted">No hourly data</div>
    </div>

    <!-- Weekly list -->
    <div class="forecast-list" v-if="activeTab === 'weekly'">
      <div
        v-for="(day, i) in weatherStore.weekly"
        :key="i"
        class="forecast-card"
        :style="{ background: conditionBg(day.condition) }"
      >
        <div class="card-left">
          <div class="temp">{{ day.high }}°</div>
          <div class="hilo text-muted">H:{{ day.high }}° &nbsp; L:{{ day.low }}°</div>
          <div class="city">{{ day.day }}</div>
          <div class="condition-badge">{{ day.condition }}</div>
        </div>
        <div class="card-right">
          <div class="weather-icon-box shadow-glow">
            <span class="icon">{{ day.icon }}</span>
          </div>
        </div>
      </div>
      <div v-if="!weatherStore.forecastLoading && !weatherStore.weekly.length" class="empty-state text-muted">No weekly data</div>
    </div>

    <BottomNav activeTab="forecast" />
  </div>
</template>

<style scoped>
.view-forecast {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.header {
  padding: 1.5rem 1.5rem 0.5rem;
  text-align: center;
}
.title { font-size: 1.15rem; font-weight: 600; }

/* Search */
.search-container { padding: 0 1rem 0.75rem; }
.search-box {
  display: flex;
  align-items: center;
  border-radius: var(--radius-md);
  padding: 0.6rem 1rem;
  border: 1px solid rgba(255,255,255,0.06);
  gap: 0.5rem;
}
.search-icon { opacity: 0.5; font-size: 0.9rem; }
.search-input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-family: inherit;
  font-size: 0.9rem;
}
.search-input::placeholder { color: rgba(255,255,255,0.3); }
.search-go {
  background: var(--color-primary);
  border: none;
  color: white;
  border-radius: var(--radius-sm);
  padding: 0.2rem 0.5rem;
  cursor: pointer;
  font-size: 0.85rem;
}

/* Current card */
.current-card {
  margin: 0 1rem 0.75rem;
  border-radius: var(--radius-lg);
  padding: 1.25rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(255,255,255,0.07);
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
  flex-shrink: 0;
}
.loading-card { justify-content: center; min-height: 80px; }
.current-temp { font-size: 2.5rem; font-weight: 300; }

/* Tabs */
.tab-row {
  display: flex;
  gap: 0.5rem;
  padding: 0 1rem 0.75rem;
  flex-shrink: 0;
}
.tab-pill {
  flex: 1;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-xl);
  border: 1px solid rgba(255,255,255,0.1);
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}
.tab-pill.active {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.loading-row, .error-row {
  text-align: center;
  font-size: 0.8rem;
  padding: 0.5rem 1rem;
}
.error-row { color: #fda4af; }

/* Lists */
.forecast-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 1rem 80px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.forecast-list::-webkit-scrollbar { display: none; }

/* 7-day cards */
.forecast-card {
  display: flex;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255,255,255,0.05);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.card-left { display: flex; flex-direction: column; gap: 0.2rem; z-index: 1; }
.temp { font-size: 2.5rem; font-weight: 400; line-height: 1; }
.hilo { font-size: 0.7rem; margin: 0.1rem 0 0.4rem; }
.city { font-size: 1rem; font-weight: 500; }
.condition-badge {
  background: rgba(0,0,0,0.3);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 500;
  color: rgba(255,255,255,0.8);
  width: fit-content;
  margin-top: 0.25rem;
  text-transform: capitalize;
}
.card-right { display: flex; align-items: center; justify-content: center; z-index: 1; }
.weather-icon-box {
  width: 70px; height: 70px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.1));
  display: flex; align-items: center; justify-content: center;
  border: 1px solid rgba(255,255,255,0.05);
}
.weather-icon-box .icon { font-size: 2.5rem; }

/* Hourly rows */
.hourly-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255,255,255,0.05);
}
.row-time { font-size: 0.85rem; font-weight: 600; width: 50px; }
.row-icon { font-size: 1.4rem; }
.row-rain { font-size: 0.75rem; }
.row-temp { font-size: 1rem; font-weight: 600; min-width: 40px; text-align: right; }

.empty-state { text-align: center; padding: 2rem; font-size: 0.85rem; }
</style>
