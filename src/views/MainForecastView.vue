<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useWeatherStore } from '../stores/weather'
import { useAuthStore } from '../stores/auth'
import BottomNav from '../components/BottomNav.vue'

const weatherStore = useWeatherStore()
const authStore = useAuthStore()
const router = useRouter()
const activeTab = ref('hourly')

onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  // Fetch current weather first (sets city), then fetch forecast
  await weatherStore.fetchWeather()
  await weatherStore.fetchForecast(weatherStore.currentCity)
})

// Map OWM weather main condition to a local theme
const conditionTheme = computed(() => {
  const main = weatherStore.conditionMain
  if (main === 'Rain' || main === 'Drizzle') return 'rain'
  if (main === 'Thunderstorm') return 'thunder'
  if (main === 'Snow') return 'snow'
  if (main === 'Clouds') return 'cloudy'
  if (main === 'Mist' || main === 'Fog' || main === 'Haze') return 'fog'
  return 'clear' // Clear, default
})

const weatherIcon = computed(() => {
  const t = conditionTheme.value
  if (t === 'rain') return '🌧️'
  if (t === 'thunder') return '⛈️'
  if (t === 'snow') return '❄️'
  if (t === 'cloudy') return '⛅'
  if (t === 'fog') return '🌫️'
  return '☀️'
})
</script>

<template>
  <div class="view-home" :class="`theme-${conditionTheme}`">

    <!-- Dynamic Weather Background Particles -->
    <div class="weather-scene">
      <!-- Rain drops -->
      <template v-if="conditionTheme === 'rain' || conditionTheme === 'thunder'">
        <span v-for="i in 20" :key="i" class="rain-drop" :style="{ left: (i * 5 - 2) + '%', animationDelay: (i * 0.1) + 's', animationDuration: (0.6 + Math.random() * 0.4) + 's' }"></span>
      </template>
      <!-- Snow flakes -->
      <template v-if="conditionTheme === 'snow'">
        <span v-for="i in 16" :key="i" class="snow-flake" :style="{ left: (i * 6.25 - 3) + '%', animationDelay: (i * 0.3) + 's', animationDuration: (2 + i * 0.2) + 's' }">❄</span>
      </template>
      <!-- Wind streaks -->
      <template v-if="conditionTheme === 'cloudy' || conditionTheme === 'fog'">
        <span v-for="i in 8" :key="i" class="wind-streak" :style="{ top: (10 + i * 10) + '%', animationDelay: (i * 0.4) + 's' }"></span>
      </template>
      <!-- Sun rays -->
      <template v-if="conditionTheme === 'clear'">
        <div class="sun-orb"></div>
        <span v-for="i in 8" :key="i" class="sun-ray" :style="{ transform: `rotate(${i * 45}deg)` }"></span>
      </template>
      <!-- Thunder bolt -->
      <template v-if="conditionTheme === 'thunder'">
        <div class="thunder-flash"></div>
      </template>
    </div>

    <div class="top-nav">
      <div class="city-badge">📍 {{ weatherStore.currentCity }}</div>
    </div>

    <!-- Main Temperature Area -->
    <div class="main-forecast">
      <!-- Big weather icon that matches condition -->
      <div class="big-weather-icon" :class="`icon-${conditionTheme}`">{{ weatherIcon }}</div>

      <div class="temperature" v-if="!weatherStore.loading">{{ weatherStore.temp }}°</div>
      <div class="temperature loading-temp" v-else>--°</div>

      <div class="condition-label" v-if="!weatherStore.loading">
        {{ weatherStore.condition }}
      </div>
      <div class="feels-row text-muted" v-if="!weatherStore.loading">
        Feels like {{ weatherStore.feelsLike }}° &nbsp;·&nbsp; 💧 {{ weatherStore.humidity }}% &nbsp;·&nbsp; 💨 {{ weatherStore.windSpeed }} m/s
      </div>
    </div>

    <!-- Forecast Tabs Area -->
    <div class="bottom-sheet bg-panel">
      <div class="tabs">
        <button :class="['tab-btn', activeTab === 'hourly' ? 'active' : '']" @click="activeTab = 'hourly'">Hourly forecast</button>
        <button :class="['tab-btn', activeTab === 'weekly' ? 'active' : '']" @click="activeTab = 'weekly'">Weekly forecast</button>
      </div>

      <!-- Hourly List -->
      <div class="hourly-list" v-if="activeTab === 'hourly'">
        <div v-for="(hour, index) in weatherStore.hourly" :key="index" class="hourly-card">
          <div class="time-label">{{ hour.time }}</div>
          <div class="weather-icon">{{ hour.icon }}</div>
          <div class="rain-chance">{{ hour.rainChance }}%</div>
          <div class="hour-temp">{{ hour.temp }}°</div>
        </div>
        <div v-if="weatherStore.forecastLoading" class="empty-state text-muted">Loading...</div>
        <div v-if="!weatherStore.forecastLoading && !weatherStore.hourly.length" class="empty-state text-muted">No data</div>
      </div>

      <!-- Weekly List -->
      <div class="hourly-list" v-if="activeTab === 'weekly'">
        <div v-for="(day, index) in weatherStore.weekly" :key="index" class="hourly-card">
          <div class="time-label">{{ day.day }}</div>
          <div class="weather-icon">{{ day.icon }}</div>
          <div class="hour-temp">H:{{ day.high }}°</div>
          <div class="rain-chance">L:{{ day.low }}°</div>
        </div>
      </div>
    </div>

    <!-- Floating Action Button -->
    <button class="fab shadow-glow pulse" @click="router.push('/ai')">
      <span class="sparkle">✨</span>
    </button>

    <BottomNav activeTab="home" />
  </div>
</template>

<style scoped>
/* ── Theme backgrounds ──────────────────────────────── */
.view-home {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  color: white;
  overflow: hidden;
  transition: background 1s ease;
  background: linear-gradient(160deg, #0f172a 0%, #1e3a5f 100%);
}
.theme-clear  { background: linear-gradient(160deg, #0369a1 0%, #0c4a6e 100%); }
.theme-cloudy { background: linear-gradient(160deg, #334155 0%, #1e293b 100%); }
.theme-rain   { background: linear-gradient(160deg, #1e3a5f 0%, #0f172a 100%); }
.theme-thunder{ background: linear-gradient(160deg, #1a1a2e 0%, #16213e 100%); }
.theme-snow   { background: linear-gradient(160deg, #cfe8ff 0%, #64748b 100%); }
.theme-fog    { background: linear-gradient(160deg, #475569 0%, #1e293b 100%); }

/* ── Weather scene / particles ────────────────────── */
.weather-scene {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

/* Rain */
.rain-drop {
  position: absolute;
  top: -20px;
  width: 2px;
  height: 18px;
  background: linear-gradient(to bottom, transparent, rgba(147,210,255,0.8));
  border-radius: 2px;
  animation: rain-fall linear infinite;
}
@keyframes rain-fall {
  0%   { top: -20px; opacity: 1; }
  100% { top: 110%; opacity: 0.5; }
}

/* Snow */
.snow-flake {
  position: absolute;
  top: -24px;
  font-size: 1rem;
  color: rgba(255,255,255,0.8);
  animation: snow-fall linear infinite;
}
@keyframes snow-fall {
  0%   { top: -24px; transform: translateX(0); opacity: 0.9; }
  50%  { transform: translateX(15px); }
  100% { top: 110%; transform: translateX(-10px); opacity: 0.3; }
}

/* Wind streaks */
.wind-streak {
  position: absolute;
  left: -60%;
  height: 2px;
  width: 30%;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent);
  border-radius: 2px;
  animation: wind-blow 2.5s ease-in-out infinite;
}
@keyframes wind-blow {
  0%   { left: -30%; opacity: 0; }
  30%  { opacity: 1; }
  100% { left: 110%; opacity: 0; }
}

/* Sun */
.sun-orb {
  position: absolute;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, #fde68a 30%, #f59e0b 70%, transparent 100%);
  box-shadow: 0 0 60px 20px rgba(251,191,36,0.4);
  animation: sun-pulse 4s ease-in-out infinite;
}
@keyframes sun-pulse {
  0%, 100% { box-shadow: 0 0 60px 20px rgba(251,191,36,0.4); }
  50%       { box-shadow: 0 0 80px 30px rgba(251,191,36,0.6); }
}
.sun-ray {
  position: absolute;
  top: 105px;
  left: 50%;
  width: 3px;
  height: 40px;
  background: linear-gradient(to bottom, rgba(251,191,36,0.5), transparent);
  transform-origin: top center;
  border-radius: 2px;
  animation: ray-spin 8s linear infinite;
}
@keyframes ray-spin {
  from { transform: rotate(var(--r, 0deg)) translateY(50px); }
  to   { transform: rotate(calc(var(--r, 0deg) + 360deg)) translateY(50px); }
}

/* Thunder flash */
.thunder-flash {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.06);
  animation: thunder-flicker 4s step-end infinite;
}
@keyframes thunder-flicker {
  0%, 90%, 100% { opacity: 0; }
  91%            { opacity: 1; }
  92%            { opacity: 0; }
  94%            { opacity: 0.6; }
  95%            { opacity: 0; }
}

/* ── Layout ──────────────────────────────────────── */
.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  font-size: 0.85rem;
  z-index: 1;
}
.city-badge {
  font-size: 0.9rem;
  font-weight: 500;
  opacity: 0.9;
}

.main-forecast {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 1.5rem;
  z-index: 1;
  position: relative;
  gap: 0.25rem;
}

/* Big animated icon */
.big-weather-icon {
  font-size: 5rem;
  line-height: 1;
  margin-bottom: 0.5rem;
  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3));
  transition: all 0.5s ease;
}
.icon-clear  { animation: float-icon 3s ease-in-out infinite; }
.icon-rain   { animation: shake-icon 0.8s ease-in-out infinite alternate; }
.icon-thunder{ animation: shake-icon 0.4s ease-in-out infinite alternate; }
.icon-snow   { animation: float-icon 4s ease-in-out infinite; }
.icon-cloudy { animation: float-icon 5s ease-in-out infinite; }
.icon-fog    { animation: float-icon 6s ease-in-out infinite; }

@keyframes float-icon {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-8px); }
}
@keyframes shake-icon {
  0%   { transform: translateX(-2px) rotate(-3deg); }
  100% { transform: translateX(2px) rotate(3deg); }
}

.temperature {
  font-size: 6rem;
  font-weight: 300;
  line-height: 1;
  margin: 0.5rem 0 0;
}
.condition-label {
  font-size: 1rem;
  text-transform: capitalize;
  opacity: 0.9;
  margin-top: 0.25rem;
}
.feels-row {
  font-size: 0.8rem;
  opacity: 0.7;
  margin-top: 0.25rem;
}

/* ── Bottom Sheet ─────────────────────────────────── */
.bottom-sheet {
  flex: 1;
  border-top-left-radius: var(--radius-xl);
  border-top-right-radius: var(--radius-xl);
  padding: 1.5rem 1rem 5rem 1rem;
  display: flex;
  flex-direction: column;
  z-index: 3;
  margin-top: auto;
  box-shadow: 0 -10px 40px rgba(0,0,0,0.3);
}

.tabs {
  display: flex;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 1.5rem;
}
.tab-btn {
  flex: 1;
  background: none;
  border: none;
  color: var(--text-muted);
  padding: 0.75rem;
  font-size: 1rem;
  cursor: pointer;
  border-bottom: 2px solid transparent;
}
.tab-btn.active {
  color: white;
  border-bottom-color: var(--color-primary);
}

.hourly-list {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  scrollbar-width: none;
}
.hourly-list::-webkit-scrollbar { display: none; }

.hourly-card {
  background: var(--surface-form);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: var(--radius-lg);
  padding: 1.25rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 70px;
  gap: 0.5rem;
}
.time-label  { font-size: 0.75rem; font-weight: 600; }
.weather-icon{ font-size: 1.5rem; }
.rain-chance { font-size: 0.7rem; color: #38bdf8; font-weight: 500; }
.hour-temp   { font-size: 0.9rem; font-weight: 600; }

/* ── FAB ─────────────────────────────────────────── */
.fab {
  position: absolute;
  right: 1.5rem;
  bottom: 5.5rem;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--color-primary);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  z-index: 10;
  cursor: pointer;
}
.fab:hover { background: var(--color-primary-hover); }
.pulse { animation: pulse 4s ease-in-out infinite; }
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
}
</style>
