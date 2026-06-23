<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const username = ref('')
const keepSignedIn = ref(false)
const mode = ref('register') // 'login' | 'register' — default to register since this is the signup page

// Per-field validation errors
const fieldErrors = ref({ username: '', email: '', password: '' })

onMounted(() => {
  if (route.query.mode) {
    mode.value = route.query.mode
  }
})

// Validate fields on submit — returns true if all valid
function validate() {
  fieldErrors.value = { username: '', email: '', password: '' }
  let valid = true

  if (mode.value === 'register') {
    if (!username.value.trim()) {
      fieldErrors.value.username = 'Username is required.'
      valid = false
    } else if (username.value.trim().length < 3) {
      fieldErrors.value.username = 'Username must be at least 3 characters.'
      valid = false
    } else if (username.value.trim().length > 50) {
      fieldErrors.value.username = 'Username must be at most 50 characters.'
      valid = false
    }
  }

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
  } else if (password.value.length < 8) {
    fieldErrors.value.password = 'Password must be at least 8 characters.'
    valid = false
  }

  return valid
}

const handleSignIn = async () => {
  authStore.error = null
  if (!validate()) return   // stop if client-side validation fails

  try {
    if (mode.value === 'register') {
      await authStore.register(email.value, username.value, password.value)
    } else {
      await authStore.login(email.value, password.value)
    }
  } catch (err) {
    // error is set in the store
  }
}

const handleGoogleSignIn = async () => {
  authStore.error = null
  try {
    await authStore.googleLogin()
  } catch (err) {
    // error is set in the store
  }
}
</script>

<template>

  <div class="view-login bg-gradient-primary">
    
    <!-- Weather AI Branding Logo -->
    <div class="brand-section">
      <div class="brand-logo shadow-glow pulse">
        <svg viewBox="0 0 24 24" fill="none" class="sparkle-icon" stroke="white" stroke-width="2">
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/>
        </svg>
      </div>
      <h2 class="brand-title">Weather AI</h2>
      <p class="brand-subtitle">Precision in every breath.</p>
    </div>

    <div class="form-container bg-panel base-shadow">
      
      <h2 class="form-title">{{ mode === 'login' ? 'Welcome Back' : 'Create Account' }}</h2>

      <!-- Error message -->
      <div v-if="authStore.error" class="error-alert">
        ⚠️ {{ authStore.error }}
      </div>

      <form @submit.prevent="handleSignIn" class="login-form" novalidate>

        <!-- username only for register mode -->
        <div class="input-group" v-if="mode === 'register'">
          <label class="input-label">Username</label>
          <div class="input-wrapper" :class="{ 'input-error': fieldErrors.username }">
            <span class="icon">👤</span>
            <input
              type="text"
              v-model="username"
              class="base-input"
              placeholder="your_username"
              @input="fieldErrors.username = ''"
            />
          </div>
          <p v-if="fieldErrors.username" class="field-error">⚠ {{ fieldErrors.username }}</p>
        </div>

        <div class="input-group">
          <label class="input-label">Email Address</label>
          <div class="input-wrapper" :class="{ 'input-error': fieldErrors.email }">
            <span class="icon">📤</span>
            <input
              type="text"
              v-model="email"
              class="base-input"
              placeholder="name@company.com"
              @input="fieldErrors.email = ''"
            />
          </div>
          <p v-if="fieldErrors.email" class="field-error">⚠ {{ fieldErrors.email }}</p>
        </div>

        <div class="input-group">
          <label class="input-label">
            <span>Password</span>
            <a v-if="mode === 'login'" href="#" class="forgot-link">Forgot password?</a>
          </label>
          <div class="input-wrapper" :class="{ 'input-error': fieldErrors.password }">
            <span class="icon">🔒</span>
            <input
              type="password"
              v-model="password"
              class="base-input"
              placeholder="Min. 8 characters"
              @input="fieldErrors.password = ''"
            />
          </div>
          <p v-if="fieldErrors.password" class="field-error">⚠ {{ fieldErrors.password }}</p>
        </div>

        <div class="checkbox-group mb-6" v-if="mode === 'login'">
          <input type="checkbox" id="keepSignedIn" v-model="keepSignedIn" class="custom-checkbox" />
          <label for="keepSignedIn">Keep me signed in</label>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="authStore.loading">
          {{ authStore.loading ? 'Please wait...' : mode === 'login' ? 'Sign In →' : 'Create Account →' }}
        </button>

        <div class="divider">
          <span>OR CONTINUE WITH</span>
        </div>

      </form>

      <button type="button" class="btn btn-glass" @click="handleGoogleSignIn" :disabled="authStore.loading">
        <span class="google-icon">G</span> Google Account
      </button>

      <div class="signin-prompt mt-6">
        <span class="text-muted">Do you have an account?</span>
        <router-link :to="{ path: '/signin', query: { mode: 'login' } }" class="signup-link">Sign In</router-link>
      </div>

    </div>



  </div>
</template>

<style scoped>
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

.signin-prompt {
  font-size: 0.9rem;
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

/* Custom Input wrapper with icon */
.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrapper .icon {
  position: absolute;
  left: 14px;
  font-size: 0.9rem;
  opacity: 0.6;
}

.forgot-link {
  color: var(--color-primary);
  text-transform: none;
  font-weight: 400;
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.custom-checkbox {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,0.2);
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.custom-checkbox:checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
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

.btn-glass {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: white;
  gap: 0.5rem;
}

.btn-glass:hover {
  background: rgba(255,255,255,0.1);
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

.signup-prompt {
  font-size: 0.9rem;
}

.form-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-align: center;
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

.signup-link {
  color: var(--color-primary);
  margin-left: 0.5rem;
  font-weight: 500;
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









