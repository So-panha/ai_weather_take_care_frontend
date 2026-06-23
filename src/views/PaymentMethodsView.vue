<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSettingsStore } from '../stores/settings'

const router = useRouter()
const settingsStore = useSettingsStore()

onMounted(() => {
  settingsStore.fetchPayments()
})

const cardBgs = [
  'linear-gradient(135deg, #4f46e5, #3b82f6)',
  'linear-gradient(135deg, #1e293b, #0f172a)'
]

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="view-payment bg-gradient-primary">
    
    <!-- Top Nav -->
    <div class="header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">Payment Methods</h2>
      <div class="placeholder"></div>
    </div>

    <div class="content">
      <h1 class="page-title text-center">Your Cards</h1>
      <p class="description text-center mb-6">Manage your saved billing methods for premium AI services.</p>

      <!-- Glassmorphism Card Stack -->
      <div class="card-list">
        <div v-if="settingsStore.loading" class="text-muted" style="text-align:center;padding:2rem">Loading cards...</div>
        
        <div v-for="(card, idx) in settingsStore.payments" :key="card.id" 
             class="credit-card shadow-glow" 
             :style="{ background: card.bg_gradient || cardBgs[idx % cardBgs.length] }">
          
          <div class="card-top justify-between flex">
             <div class="chip">
               <svg viewBox="0 0 40 30" width="30" height="24">
                  <rect x="0" y="0" width="40" height="30" rx="4" fill="rgba(255,255,255,0.8)"/>
                  <path d="M 12 0 L 12 30 M 28 0 L 28 30 M 0 15 L 40 15" stroke="rgba(0,0,0,0.2)" stroke-width="1.5"/>
               </svg>
             </div>
             <div class="default-badge" v-if="card.is_default">Default</div>
          </div>

          <div class="card-middle">
            <span class="card-number">•••• •••• •••• {{ card.last4 }}</span>
          </div>

          <div class="card-bottom justify-between flex items-center">
             <div class="card-expiration">
               <span class="text-overline">VALID THRU</span>
               <div class="exp-date">{{ card.expiry }}</div>
             </div>
             <div class="brand-name">{{ card.card_type }}</div>
          </div>
        </div>

        <div v-if="!settingsStore.loading && !settingsStore.payments.length" class="empty-state" style="text-align:center; padding: 2rem">
          <p class="text-muted">No payment methods saved yet.</p>
        </div>
      </div>

      <!-- Add New Card Button -->
      <button class="btn btn-dashed mt-6">
        <span class="add-icon">+</span> Add New Payment Method
      </button>

    </div>
  </div>
</template>

<style scoped>
.view-payment {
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
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.description {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.credit-card {
  width: 100%;
  height: 200px;
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.1);
}

.credit-card::before {
  content: '';
  position: absolute;
  top: -50px; right: -50px;
  width: 150px; height: 150px;
  background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.default-badge {
  background: rgba(255,255,255,0.2);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-xl);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.card-number {
  font-size: 1.4rem;
  letter-spacing: 0.15em;
  font-family: monospace;
}

.text-overline {
  font-size: 0.55rem;
  letter-spacing: 0.05em;
  opacity: 0.7;
}

.exp-date {
  font-size: 0.9rem;
  font-weight: 500;
  margin-top: 0.2rem;
}

.brand-name {
  font-size: 1.1rem;
  font-weight: 700;
  font-style: italic;
  letter-spacing: 0.05em;
}

.btn-dashed {
  width: 100%;
  padding: 1.25rem;
  background: transparent;
  border: 2px dashed rgba(255,255,255,0.2);
  border-radius: var(--radius-lg);
  color: var(--text-muted);
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.2s;
}

.btn-dashed:hover {
  background: rgba(255,255,255,0.05);
  color: white;
  border-color: rgba(255,255,255,0.4);
}

.add-icon {
  font-size: 1.25rem;
  font-weight: 300;
}
</style>
