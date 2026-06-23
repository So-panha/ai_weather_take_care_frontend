<script setup>
import { useRouter } from 'vue-router'

defineProps({
  activeTab: {
    type: String,
    default: 'home'
  }
})

const router = useRouter()

const navigateTo = (path) => {
  router.push(path)
}
</script>

<template>
  <div class="bottom-nav">
    <div class="nav-item" :class="{ active: activeTab === 'home' }" @click="navigateTo('/home')">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">Home</span>
    </div>
    <div class="nav-item" :class="{ active: activeTab === 'forecast' }" @click="navigateTo('/forecast')">
      <span class="nav-icon">☀️</span>
      <span class="nav-label">Forecast</span>
    </div>
    <div class="nav-item" :class="{ active: activeTab === 'ai' }" @click="navigateTo('/ai')">
      <span class="nav-icon">✨</span>
      <span class="nav-label">AI</span>
    </div>
    <div class="nav-item" :class="{ active: activeTab === 'history' }" @click="navigateTo('/history')">
      <span class="nav-icon">⏱️</span>
      <span class="nav-label">History</span>
    </div>
    <div class="nav-item" :class="{ active: activeTab === 'settings' }" @click="navigateTo('/settings')">
      <span class="nav-icon">⚙️</span>
      <span class="nav-label">Settings</span>
    </div>
  </div>
</template>

<style scoped>
.bottom-nav {
  position: absolute;
  bottom: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  background: #1e293b;
  padding: 1rem 1.5rem 1.5rem 1.5rem;
  z-index: 5;
  border-top: 1px solid rgba(255,255,255,0.05);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;
}

.nav-item:hover {
  color: rgba(255, 255, 255, 0.8);
}

.nav-item.active {
  color: #38bdf8;
}

.nav-icon {
  font-size: 1.2rem;
}

.nav-label {
  font-size: 0.65rem;
  font-weight: 500;
}
</style>
