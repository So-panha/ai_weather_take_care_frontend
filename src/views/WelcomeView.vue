<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToLogin = () => {
  router.push('/signin')
}

// Redirect to login page in sign-up mode
const goToSignUp = () => {
  router.push({ path: '/signup', query: { mode: 'register' } })
}

// In a real app with OAuth detection, we might route to welcome-back automatically
</script>

<template>
  <div class="view-welcome bg-gradient-primary">
    <!-- Top Branding -->
    
    <div class="header">
      <span class="brand-text">SMART WEATHER AI</span>
      <div class="signal-icons">
        <!-- Mock battery/signal layout -->
        <span class="icon-signal">▼</span>
        <span class="icon-battery">▮</span>
      </div>
    </div>

    <!-- Main Content -->
    <div class="welcome-content">
      <h1 class="title">Welcome</h1>
      <p class="subtitle">Create your account</p>

      <div class="cloud-frame slide-up shadow-glow">
        <svg class="cloud-icon" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <!-- Complex 3D-like cloud SVG path for basic representation -->
          <path d="M17.5 19H9C5.68629 19 3 16.3137 3 13C3 9.99126 5.21557 7.49841 8.10656 7.06223C8.5833 4.21855 11.054 2 14 2C16.892 2 19.3248 4.14811 19.8631 6.91572C21.6506 7.4116 23 9.06678 23 11.0833C23 13.3385 21.1716 15.1667 18.9167 15.1667H17.5" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M17.5 19C17.5 19 23 18.5 23 11C23 8.5 20.4 7 19.9 6.9" fill="rgba(255,255,255,0.2)"/>
          <path d="M17.5 19C17.5 19 23 18.5 23 11C23 8.5 20.4 7 19.9 6.9" fill="rgba(255,255,255,0.5)"/>
        </svg>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="btn btn-white base-shadow mb-4" @click="goToLogin">Login</button>
      <button class="btn btn-panel base-shadow" @click="goToSignUp">Sign Up</button>
    </div>
  </div>
</template>

<style scoped>
.view-welcome {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 2rem 2rem 3rem 2rem;
  color: white;
  justify-content: space-between;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
}

.brand-text {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.7);
}

.signal-icons {
  display: flex;
  gap: 0.4rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.7rem;
}

.welcome-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 3rem;
}

.cloud-frame {
  width: 140px;
  height: 140px;
  background: var(--color-accent);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(-5deg);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  margin-bottom: 2rem;
}

.cloud-icon {
  width: 80px;
  height: 80px;
  transform: rotate(5deg);
}

.btn-panel {
  background: var(--surface-panel);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.base-shadow {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.slide-up {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px) rotate(-5deg); }
  50% { transform: translateY(-10px) rotate(-3deg); }
  100% { transform: translateY(0px) rotate(-5deg); }
}

.shadow-glow {
  box-shadow: 0 15px 35px rgba(28, 83, 132, 0.5);
}
</style>
