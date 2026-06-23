<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const API_BASE = (import.meta.env.VITE_API_URL || '').replace('/api/v1', '') || (import.meta.env.DEV ? 'http://localhost:8000' : window.location.origin)

const avatarSrc = computed(() => {
  if (authStore.user?.avatar_url) {
    return `${API_BASE}${authStore.user.avatar_url}`
  }
  return 'https://placekitten.com/200/200'
})

const menuItems = [
  { label: 'My Information', icon: '👤', path: '/settings/info' },
  { label: 'History', icon: '⏲️', path: '/history' },
  { label: 'Payment Methods', icon: '💳', path: '/settings/payment' },
  { label: 'Settings', icon: '⚙️', path: '/settings/general' },
  { label: 'Change Password', icon: '🔒', path: '/settings/password' }
]

const goBack = () => {
  router.push('/home')
}

const showLogoutModal = ref(false)  

const triggerLogOutConfirm = () => {
  showLogoutModal.value = true
}

const cancelLogOut = () => {
  showLogoutModal.value = false
}

const handleLogOut = () => {
  authStore.logout()
  showLogoutModal.value = false
}
</script>

<template>
  <div class="view-profile bg-gradient-primary">
    
    <div class="header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">Profile</h2>
      <div class="placeholder"></div>
    </div>

      <!-- Avatar Section -->
      <div class="profile-header">
        <div class="avatar-ring shadow-glow">
          <img :src="avatarSrc" alt="Avatar" class="avatar-img" />
        </div>
        <h1 class="user-name">{{ authStore.user?.full_name || authStore.user?.username || 'User' }}</h1>
        <button class="edit-btn" @click="router.push('/settings/info')">EDIT PROFILE</button>
      </div>

    <!-- Menu List -->
    <div class="menu-list bg-panel shadow-glow">
      <div 
        v-for="(item, idx) in menuItems" 
        :key="idx" 
        class="menu-item"
        @click="router.push(item.path)"
      >
        <div class="item-left">
          <span class="menu-icon bg-glass">{{ item.icon }}</span>
          <span class="menu-label">{{ item.label }}</span>
        </div>
        <span class="chevron">›</span>
      </div>

      <!-- Logout mapped distinctly -->
      <div class="menu-item logout-item" @click="triggerLogOutConfirm">
        <div class="item-left">
          <span class="menu-icon bg-glass logout-icon">🚪</span>
          <span class="menu-label text-danger">Log Out</span>
        </div>
        <span class="chevron text-danger">›</span>
      </div>
    </div>

    <!-- Modals -->
    <div v-if="showLogoutModal" class="modal-overlay">
      <div class="modal-box shadow-glow">
        <h3 class="modal-title">Are you sure<br/>to log out</h3>
        <div class="modal-actions">
          <button class="btn modal-cancel" @click="cancelLogOut">Cancel</button>
          <button class="btn modal-confirm" @click="handleLogOut">Continue</button>
        </div>
      </div>
    </div>

    <BottomNav activeTab="settings" />
  </div>
</template>

<style scoped>
.view-profile {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  font-weight: 600;
}

.placeholder {
  width: 24px;
}

.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
  padding-top: 1rem;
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
  margin-bottom: 1rem;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--surface-panel);
}

.user-name {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  letter-spacing: 0.05em;
}

.edit-btn {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.1);
  color: white;
  padding: 0.4rem 1rem;
  border-radius: var(--radius-xl);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  cursor: pointer;
}

/* Menu section */
.menu-list {
  flex: 1;
  border-top-left-radius: var(--radius-xl);
  border-top-right-radius: var(--radius-xl);
  padding: 1rem 1.5rem 90px; /* space for bottom nav */
  display: flex;
  flex-direction: column;
  box-shadow: 0 -10px 40px rgba(0,0,0,0.2);
  overflow-y: auto;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  cursor: pointer;
  transition: opacity 0.2s;
}
.menu-item:hover {
  opacity: 0.8;
}

.menu-item:last-child {
  border-bottom: none;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.menu-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  border: 1px solid rgba(255,255,255,0.05);
}

.menu-label {
  font-size: 0.95rem;
  font-weight: 500;
}

.chevron {
  font-size: 1.5rem;
  color: var(--text-muted);
}

.text-danger {
  color: #fb7185;
}

.logout-icon {
  color: #fb7185;
}

/* Modal */
.modal-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(15, 23, 42, 0.6);
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  backdrop-filter: blur(2px);
}

.modal-box {
  background: var(--surface-form);
  width: 100%;
  border-radius: var(--radius-lg);
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.05);
}

.modal-title {
  font-size: 1.5rem;
  line-height: 1.2;
  margin-bottom: 2rem;
  font-weight: 600;
}

.modal-actions {
  display: flex;
  gap: 1rem;
}

.modal-cancel {
  flex: 1;
  background: #ff9a9e; /* Peach-pink */
  color: white;
  border-radius: var(--radius-xl);
}

.modal-confirm {
  flex: 1;
  background: #7ca8ff; /* Soft blue */
  color: white;
  border-radius: var(--radius-xl);
}
</style>
