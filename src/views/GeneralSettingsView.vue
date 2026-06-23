<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useSettingsStore } from '../stores/settings'

const router = useRouter()
const settingsStore = useSettingsStore()

const goBack = () => {
  router.back()
}

const settingsGroup = ref({
  appearance: {
    darkMode: true,
    compactView: false,
    animations: false
  },
  notifications: {
    pushAlerts: true,
    stormWarning: true
  },
  system: {
    locationTracking: true
  }
})

onMounted(async () => {
  await settingsStore.fetchPreferences()
  if (settingsStore.preferences) {
    const p = settingsStore.preferences
    settingsGroup.value = {
      appearance: { darkMode: p.dark_mode, compactView: p.compact_view, animations: p.reduce_animations },
      notifications: { pushAlerts: p.push_alerts, stormWarning: p.storm_warning },
      system: { locationTracking: p.location_services }
    }
  }
})

watch(settingsGroup, async (val) => {
  await settingsStore.updatePreferences({
    dark_mode: val.appearance.darkMode,
    compact_view: val.appearance.compactView,
    reduce_animations: val.appearance.animations,
    push_alerts: val.notifications.pushAlerts,
    storm_warning: val.notifications.stormWarning,
    location_services: val.system.locationTracking
  })
}, { deep: true })
</script>

<template>
  <div class="view-general-settings bg-gradient-primary">
    
    <!-- Top Nav -->
    <div class="header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">General Settings</h2>
      <div class="placeholder"></div>
    </div>

    <!-- Content -->
    <div class="content">

      <div class="settings-section">
        <h3 class="section-title text-overline">APPEARANCE</h3>
        <div class="settings-card bg-panel shadow-glow">
          
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Dark Mode</div>
              <div class="setting-desc">Use deep space gradients layout</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settingsGroup.appearance.darkMode" />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Compact View</div>
              <div class="setting-desc">Decrease whitespace in lists</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settingsGroup.appearance.compactView" />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Reduce Animations</div>
              <div class="setting-desc">Disable cloud floting and pulses</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settingsGroup.appearance.animations" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div class="settings-section mt-6">
        <h3 class="section-title text-overline">NOTIFICATIONS</h3>
        <div class="settings-card bg-panel shadow-glow">
          
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Push Alerts</div>
              <div class="setting-desc">Real-time local weather updates</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settingsGroup.notifications.pushAlerts" />
              <span class="slider"></span>
            </label>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Severe Storm Warnings</div>
              <div class="setting-desc">Immediate alerts for hazardous weather</div>
            </div>
            <label class="toggle-switch toggle-danger">
              <input type="checkbox" v-model="settingsGroup.notifications.stormWarning" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div class="settings-section mt-6">
        <h3 class="section-title text-overline">SYSTEM PERMISSIONS</h3>
        <div class="settings-card bg-panel shadow-glow">
          
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-name">Location Services</div>
              <div class="setting-desc">Required for hyper-local area forecasts</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settingsGroup.system.locationTracking" />
              <span class="slider"></span>
            </label>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.view-general-settings {
  flex: 1;
  display: flex;
  flex-direction: column;
  color: white;
  position: relative;
  overflow: hidden;
}

.header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(30, 48, 70, 0.4);
}

.back-btn {
  background: none;
  border: none;
  color: white;
  font-size: 1.25rem;
  cursor: pointer;
}

.title {
  font-size: 1.15rem;
  font-weight: 500;
}

.placeholder {
  width: 24px;
}

.content {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  padding-bottom: 2rem;
}

.settings-section {
  display: flex;
  flex-direction: column;
}

.section-title {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
  padding-left: 0.5rem;
}

.settings-card {
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255,255,255,0.05);
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1rem;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.setting-item:last-child {
  border-bottom: none;
}

.setting-name {
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.setting-desc {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.5);
}

/* Custom CSS Toggle Switch matching Dark UI */
.toggle-switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(255,255,255,0.2);
  transition: .3s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .3s;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

input:checked + .slider {
  background-color: var(--color-primary);
}

input:focus + .slider {
  box-shadow: 0 0 1px var(--color-primary);
}

input:checked + .slider:before {
  transform: translateX(20px);
}

.toggle-danger input:checked + .slider {
  background-color: #fb7185;
}
</style>
