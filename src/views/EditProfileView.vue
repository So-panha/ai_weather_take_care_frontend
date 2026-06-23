<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const fullName = ref('')
const email = ref('')
const location = ref('')
const saving = ref(false)
const saveError = ref('')
const saveSuccess = ref(false)
const avatarInput = ref(null)
const uploadingAvatar = ref(false)

const API_BASE = (import.meta.env.VITE_API_URL || '').replace('/api/v1', '') || (import.meta.env.DEV ? 'http://localhost:8000' : window.location.origin)

const avatarSrc = computed(() => {
  if (authStore.user?.avatar_url) {
    return `${API_BASE}${authStore.user.avatar_url}`
  }
  return 'https://placekitten.com/200/200'
})

onMounted(() => {
  if (authStore.user) {
    fullName.value = authStore.user.full_name || ''
    email.value = authStore.user.email || ''
    location.value = authStore.user.location || ''
  }
})

const goBack = () => {
  router.back()
}

const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

const onAvatarChange = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return
  uploadingAvatar.value = true
  saveError.value = ''
  try {
    await authStore.uploadAvatar(file)
  } catch (err) {
    saveError.value = err.response?.data?.detail || 'Failed to upload image'
  } finally {
    uploadingAvatar.value = false
  }
}

const saveChanges = async () => {
  saving.value = true
  saveError.value = ''
  saveSuccess.value = false
  try {
    const updates = {}
    if (fullName.value !== (authStore.user?.full_name || '')) updates.full_name = fullName.value
    if (email.value !== (authStore.user?.email || '')) updates.email = email.value
    if (location.value !== (authStore.user?.location || '')) updates.location = location.value

    if (Object.keys(updates).length === 0) {
      goBack()
      return
    }

    await authStore.updateProfile(updates)
    saveSuccess.value = true
    setTimeout(() => goBack(), 600)
  } catch (err) {
    saveError.value = err.response?.data?.detail || 'Failed to save changes'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="view-edit-profile bg-gradient-primary">
    
    <!-- Top Nav -->
    <div class="header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">Edit Profile</h2>
      <div class="placeholder"></div>
    </div>

    <!-- Content -->
    <div class="content">
      
      <!-- Avatar Section -->
      <div class="profile-header">
        <div class="avatar-ring shadow-glow" @click="triggerAvatarUpload">
          <img :src="avatarSrc" alt="Avatar" class="avatar-img" />
          <div class="edit-badge" :class="{ uploading: uploadingAvatar }">
            {{ uploadingAvatar ? '⏳' : '✏️' }}
          </div>
        </div>
        <input
          ref="avatarInput"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          style="display: none"
          @change="onAvatarChange"
        />
        <p class="member-status text-overline text-muted">ATMOSPHERE AI MEMBER</p>
      </div>

      <form class="profile-form" @submit.prevent="saveChanges">
        
        <div class="input-group bg-panel">
          <label class="input-label">FULL NAME</label>
          <div class="input-wrapper">
            <span class="icon">👤</span>
            <input type="text" v-model="fullName" class="clear-input" placeholder="Enter your name" />
          </div>
        </div>

        <div class="input-group bg-panel">
          <label class="input-label">EMAIL ADDRESS</label>
          <div class="input-wrapper">
            <span class="icon">✉️</span>
            <input type="email" v-model="email" class="clear-input" placeholder="Enter your email" />
          </div>
        </div>

        <div class="input-group bg-panel">
          <label class="input-label">LOCATION</label>
          <div class="input-wrapper">
            <span class="icon">📍</span>
            <input type="text" v-model="location" class="clear-input" placeholder="Enter your location" />
          </div>
        </div>

        <div class="pref-label text-overline text-muted mt-6">
          NOTIFICATION PREFERENCES
        </div>

        <!-- Error / Success Messages -->
        <div v-if="saveError" class="msg msg-error">{{ saveError }}</div>
        <div v-if="saveSuccess" class="msg msg-success">✓ Profile saved!</div>

      </form>
    </div>

    <!-- Bottom Action Area -->
    <div class="bottom-action">
      <button class="btn btn-purple shadow-glow" @click="saveChanges" :disabled="saving">
        <span class="check">✓</span> {{ saving ? 'Saving...' : 'Save Changes' }}
      </button>
    </div>

  </div>
</template>

<style scoped>
.view-edit-profile {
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
  padding: 2rem 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2.5rem;
}

.avatar-ring {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 1rem;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--surface-panel);
}

.edit-badge {
  position: absolute;
  bottom: 0; right: 0;
  width: 28px;
  height: 28px;
  background: #a855f7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  border: 2px solid var(--surface-panel);
  cursor: pointer;
}

.text-overline {
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.profile-form {
  width: 100%;
}

.input-group {
  border-radius: var(--radius-xl);
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(255,255,255,0.05);
}

.input-label {
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.25rem;
  display: block;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.icon {
  font-size: 1rem;
  opacity: 0.8;
}

.clear-input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-size: 0.95rem;
  font-family: inherit;
}

.pref-label {
  padding-left: 0.5rem;
}

.msg {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-xl);
  font-size: 0.85rem;
  text-align: center;
}

.msg-error {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.msg-success {
  background: rgba(34, 197, 94, 0.2);
  color: #86efac;
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.bottom-action {
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(30,48,70, 0.95) 40%, rgba(30,48,70, 0) 100%);
}

.btn-purple {
  background: #a855f7;
  color: white;
  border-radius: var(--radius-xl);
  flex-direction: row;
  gap: 0.5rem;
}
.btn-purple:hover {
  background: #9333ea;
}
.btn-purple:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.check {
  background: white;
  color: #a855f7;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  font-weight: bold;
}
</style>
