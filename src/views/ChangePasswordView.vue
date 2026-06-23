<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="view-password bg-gradient-primary">
    
    <!-- Top Nav -->
    <div class="header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">Change Password</h2>
      <div class="placeholder"></div>
    </div>

    <!-- Content -->
    <div class="content">
      <h1 class="page-title">Secure Your Account</h1>
      <p class="description">
        Your new password should be at least 12 characters long and include a combination of letters, numbers, and special symbols to ensure maximum security for your weather data.
      </p>

      <form class="password-form" @submit.prevent="goBack">
        
        <div class="input-group">
          <label class="input-label">CURRENT PASSWORD</label>
          <div class="input-wrapper bg-panel">
            <input type="password" v-model="currentPassword" class="clear-input" placeholder="............" />
            <span class="icon-eye">👁️</span>
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">NEW PASSWORD</label>
          <div class="input-wrapper bg-panel">
            <input type="password" v-model="newPassword" class="clear-input" placeholder="Enter new password" />
            <span class="icon-eye">👁️</span>
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">CONFIRM NEW PASSWORD</label>
          <div class="input-wrapper bg-panel">
            <input type="password" v-model="confirmPassword" class="clear-input" placeholder="Re-enter new password" />
            <span class="icon-eye">👁️</span>
          </div>
        </div>

        <div class="validation-checks">
          <div class="check-item">
            <span class="check-icon">✓</span>
            <span class="check-text">12+ characters</span>
          </div>
          <div class="check-item">
            <span class="check-icon">✓</span>
            <span class="check-text">One uppercase & one symbol</span>
          </div>
        </div>

      </form>
    </div>

    <!-- Bottom Action Area -->
    <div class="bottom-action">
      <button class="btn btn-purple shadow-glow" @click="goBack">Update Password</button>
    </div>

  </div>
</template>

<style scoped>
.view-password {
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
}

.page-title {
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.description {
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
}

.input-group {
  margin-bottom: 1.25rem;
}

.input-label {
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
  display: block;
}

.input-wrapper {
  display: flex;
  align-items: center;
  border-radius: var(--radius-xl);
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255,255,255,0.05);
}

.clear-input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-size: 0.9rem;
  padding: 0.5rem 0;
  font-family: inherit;
}
.clear-input::placeholder {
  color: rgba(255,255,255,0.3);
}

.icon-eye {
  opacity: 0.5;
  font-size: 1.2rem;
  cursor: pointer;
}

.validation-checks {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255,255,255,0.5);
  font-size: 0.75rem;
}

.check-icon {
  width: 14px;
  height: 14px;
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.55rem;
}

.bottom-action {
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(30,48,70, 0.95) 40%, rgba(30,48,70, 0) 100%);
}

.btn-purple {
  background: #a855f7; /* Matching the purple button color */
  color: white;
  border-radius: var(--radius-xl);
}
.btn-purple:hover {
  background: #9333ea;
}
</style>
