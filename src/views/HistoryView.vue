<script setup>
import { onMounted } from 'vue'
import BottomNav from '../components/BottomNav.vue'
import { useHistoryStore } from '../stores/history'

const historyStore = useHistoryStore()

onMounted(() => {
  historyStore.fetchHistory()
})
</script>

<template>
  <div class="view-history bg-gradient-primary">
    
    <div class="header">
      <h2 class="title">History</h2>
      <span class="history-icon">⏱️</span>
    </div>

    <!-- Search box -->
    <div class="search-container px-4">
      <div class="search-box bg-panel">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="Search consultations..." class="search-input" />
        <span class="mic-icon">🎙️</span>
      </div>
    </div>

    <!-- Subheader -->
    <div class="subheader px-4">
      <span class="records-count text-muted text-overline">{{ historyStore.items.length }} TOTAL RECORDS</span>
      <button class="clear-btn text-overline">CLEAR ALL 🗑️</button>
    </div>

    <!-- History List -->
    <div class="history-list px-4">
      <div v-if="historyStore.loading" class="text-muted" style="padding: 2rem; text-align: center">Loading history...</div>

      <div v-for="(group, idx) in historyStore.grouped" :key="idx" class="history-group">
        <h3 class="group-title text-overline">{{ group.group }}</h3>
        
        <div class="history-card bg-glass" v-for="(item, i) in group.items" :key="i">
          <div class="card-top">
            <div class="card-icon bg-panel shadow-glow">{{ item.icon }}</div>
            <div class="card-header-info">
              <h4 class="item-title">{{ item.title }}</h4>
              <p class="item-text text-muted">{{ item.text }}</p>
            </div>
            <div class="item-time text-muted">{{ new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}</div>
          </div>
          
          <div class="card-tags mt-2">
            <span class="history-badge" v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </div>

      <div v-if="!historyStore.loading && !historyStore.items.length" class="empty-state text-muted" style="text-align:center;padding:2rem">
        No consultation history yet. Ask the AI something!
      </div>
    </div>

    <BottomNav activeTab="history" />
  </div>
</template>

<style scoped>
.view-history {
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
  justify-content: center;
  position: relative;
}

.title {
  font-size: 1.15rem;
  font-weight: 600;
}

.history-icon {
  position: absolute;
  right: 1.5rem;
  font-size: 1.25rem;
  color: var(--text-muted);
}

.px-4 {
  padding: 0 1rem;
}

.search-box {
  display: flex;
  align-items: center;
  border-radius: var(--radius-xl);
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255,255,255,0.05);
}

.search-icon, .mic-icon {
  opacity: 0.6;
  font-size: 1rem;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-family: inherit;
  padding: 0 0.75rem;
}

.subheader {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  align-items: center;
}

.text-overline {
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.clear-btn {
  background: transparent;
  border: none;
  color: #38bdf8;
  cursor: pointer;
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 90px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.group-title {
  color: var(--text-muted);
  margin-bottom: 0.75rem;
}

.history-card {
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  margin-bottom: 1rem;
}

.card-top {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  border: 1px solid rgba(255,255,255,0.1);
  flex-shrink: 0;
}

.card-header-info {
  flex: 1;
}

.item-title {
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.item-text {
  font-size: 0.75rem;
  line-height: 1.4;
}

.item-time {
  font-size: 0.65rem;
}

.card-tags {
  display: flex;
  gap: 0.5rem;
  padding-left: 56px; /* align with text, bypassing icon width */
}

.history-badge {
  background: rgba(56, 189, 248, 0.15);
  color: #38bdf8;
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-xl);
  font-size: 0.55rem;
  letter-spacing: 0.05em;
}
</style>
