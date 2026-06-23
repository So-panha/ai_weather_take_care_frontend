<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

const fieldErrors = ref({ email: '', password: '' })

function validate() {
  fieldErrors.value = { email: '', password: '' }
  let valid = true

  if (!email.value.trim()) {
    fieldErrors.value.email = 'Email is required.'
    valid = false
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.value)) {
      fieldErrors.value.email = 'Please enter a valid email address.'
      valid = false
    }
  }

  if (!password.value) {
    fieldErrors.value.password = 'Password is required.'
    valid = false
  }

  return valid
}

const handleSignIn = async () => {
  authStore.error = null
  if (!validate()) return
  try {
    await authStore.login(email.value, password.value)
  } catch (err) {
    // Error is handled in store
  }
}

const handleGoogleSignIn = async () => {
  authStore.error = null
  try {
    await authStore.googleLogin()
  } catch (err) {
    // Error is handled in store
  }
}
</script>

<template>
  <div class="view-login bg-gradient-primary">
    
    <div class="brand-section">
      <div class="brand-logo shadow-glow pulse">
        <svg viewBox="0 0 24 24" fill="none" class="sparkle-icon" stroke="white" stroke-width="2">
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/>
        </svg>
      </div>
      <h2 class="brand-title">Weather AI</h2>
      <p class="brand-subtitle">Precision in every breath.</p>
    </div>

    <!-- Login Box -->
    <div class="form-container bg-panel base-shadow">
      <h3 class="welcome-text">Welcome back</h3>
      <p class="welcome-sub mb-6">Login to access hyper-local forecasts.</p>
     
      <div class="divider">
        <span>OR</span>
      </div>

      <div v-if="authStore.error" class="error-alert mb-4">
        ⚠️ {{ authStore.error }}
      </div>

      <form @submit.prevent="handleSignIn" class="login-form" novalidate>
        <div class="input-group">
          <div class="input-wrapper" :class="{ 'input-error': fieldErrors.email }">
            <span class="icon">📤</span>
            <input
              type="text"
              v-model="email"
              class="base-input"
              placeholder="Email address"
              @input="fieldErrors.email = ''"
            />
          </div>
          <p v-if="fieldErrors.email" class="field-error">⚠ {{ fieldErrors.email }}</p>
        </div>

        <div class="input-group mt-3">
          <div class="input-wrapper" :class="{ 'input-error': fieldErrors.password }">
            <span class="icon">🔒</span>
            <input
              type="password"
              v-model="password"
              class="base-input"
              placeholder="Password"
              @input="fieldErrors.password = ''"
            />
          </div>
          <p v-if="fieldErrors.password" class="field-error">⚠ {{ fieldErrors.password }}</p>
        </div>

        <button type="submit" class="btn btn-primary mt-6" :disabled="authStore.loading">
          {{ authStore.loading ? 'Authenticating...' : 'Continue →' }}
        </button>
        
        <div class="divider">
          <span>OR CONTINUE WITH</span>
        </div>

      </form>

      <button type="button" class="btn btn-glass mb-4" @click="handleGoogleSignIn" :disabled="authStore.loading">
        <span class="google-icon">G</span> Google Account
      </button>
         
      <div class="signup-prompt mt-6">
        <span class="text-muted">Don't have an account?</span>
        <router-link :to="{ path: '/signup', query: { mode: 'register' } }" class="signup-link">Sign Up</router-link>
      </div>
      
    </div>

    <div class="badge-active">
      <span class="indicator"></span> Atmospheric Intelligence Active
    </div>

  </div>
  
</template>

<style scoped>
/* Inherits much layout from SignInView logically, scoped here for precision */
.view-login {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding: 3rem 1.5rem 5rem 1.5rem; /* Increased top and bottom padding */
  align-items: center;
  justify-content: center; /* Back to center but min-height handles overflow */
}

.brand-section {
  text-align: center;
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.brand-logo {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.sparkle-icon {
  width: 32px;
  height: 32px;
}

.brand-title {
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.brand-subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.form-container {
  width: 100%;
  border-radius: var(--radius-lg);
  padding: 2rem 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.welcome-text {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.welcome-sub {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrapper .icon {
  position: absolute;
  left: 14px;
  font-size: 1rem;
  opacity: 0.6;
}

.btn-glass {
  background: rgba(45, 63, 85, 0.9);
  border: 1px solid rgba(255,255,255,0.05);
  color: white;
  gap: 0.5rem;
}

.google-icon {
  font-weight: bold;
  color: #4285F4;
  background: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.5rem 0;
  color: rgba(255,255,255,0.3);
  font-size: 0.65rem;
  letter-spacing: 0.05em;
}

.divider::before, .divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.divider span {
  padding: 0 10px;
}

.signup-prompt {
  font-size: 0.9rem;
}

.signup-link {
  color: var(--color-primary);
  margin-left: 0.5rem;
  font-weight: 500;
}

.footer-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
}

.footer-links a {
  color: rgba(255, 255, 255, 0.4);
}

.dot {
  font-size: 0.5rem;
}

.badge-active {
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-xl);
  padding: 0.5rem 1.25rem;
  font-size: 0.75rem;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.error-alert {
  background: rgba(251, 113, 133, 0.15);
  border: 1px solid rgba(251, 113, 133, 0.3);
  color: #fda4af;
  border-radius: var(--radius-md);
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.indicator {
  width: 6px;
  height: 6px;
  background-color: #38bdf8;
  border-radius: 50%;
  box-shadow: 0 0 8px #38bdf8;
}

.field-error {
  color: #fda4af;
  font-size: 0.78rem;
  margin-top: 0.3rem;
  text-align: left;
  padding-left: 0.25rem;
}

.input-error {
  border-radius: var(--radius-md);
  outline: 1px solid rgba(251, 113, 133, 0.6);
}
</style>
