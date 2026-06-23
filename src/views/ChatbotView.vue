<script setup>
import { useRouter } from 'vue-router'
import { ref, nextTick, onMounted } from 'vue'
import BottomNav from '../components/BottomNav.vue'
import { useChatStore } from '../stores/chat'
import { useWeatherStore } from '../stores/weather'

const router = useRouter()
const chatStore = useChatStore()
const weatherStore = useWeatherStore()
const prompt = ref('')
const chatContainer = ref(null)

const quickChips = ['Weekly Outlook', 'Pollen Count', 'UV Index', 'Storm Warning']

const goBack = () => {
  router.push('/home')
}

const sendMessage = async () => {
  const text = prompt.value.trim()
  if (!text || chatStore.loading) return
  prompt.value = ''
  await chatStore.sendMessage(text, weatherStore.currentWeather)
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const handleChip = (chip) => {
  prompt.value = chip
  sendMessage()
}

// Silently load live weather so the AI always has context to answer with
onMounted(async () => {
  if (!weatherStore.currentWeather) {
    await weatherStore.fetchWeather()
  }
})
</script>

<template>
  <div class="view-ai bg-gradient-primary">
    <!-- Header -->
    <div class="chat-header">
      <button class="back-btn" @click="goBack">←</button>
      <h2 class="title">AI Assistant</h2>
      <div class="ai-badge shadow-glow">
        <span class="sparkle">✨</span>
      </div>
    </div>

    <!-- Chat History -->
    <div class="chat-history" ref="chatContainer">
      
      <!-- Render actual messages from store -->
      <template v-for="(msg, idx) in chatStore.messages" :key="idx">
        <div v-if="msg.role === 'user'" class="msg-wrapper msg-right">
          <div class="msg-bubble user-bubble">{{ msg.text }}</div>
        </div>
        <div v-else class="msg-wrapper msg-left mt-2">
          <div class="ai-icon-mini shadow-glow">✨</div>
          <div class="msg-group">
            <div class="msg-bubble ai-bubble bg-panel">{{ msg.text }}</div>
            <!-- Weather widget if present -->
            <div v-if="msg.widget" class="msg-bubble ai-widget bg-panel mt-2">
              <div class="widget-date text-muted text-overline">CURRENT CONDITIONS</div>
              <div class="widget-row justify-between flex items-center">
                <span class="widget-temp">{{ msg.widget.temp }}°C</span>
                <div class="widget-weather-block flex flex-col items-center">
                  <span class="widget-icon">{{ msg.widget.icon }}</span>
                  <span class="widget-desc">{{ msg.widget.condition }}</span>
                </div>
              </div>
              <div class="widget-accent"></div>
            </div>
          </div>
        </div>
      </template>

      <!-- Empty state if no messages yet -->
      <div v-if="!chatStore.messages.length" class="empty-chat">
        <div class="ai-icon-big shadow-glow">✨</div>
        <p class="text-muted">Ask me anything about the weather!</p>
      </div>

      <!-- AI typing indicator -->
      <div v-if="chatStore.loading" class="msg-wrapper msg-left mt-2">
        <div class="ai-icon-mini shadow-glow">✨</div>
        <div class="typing-indicator bg-panel">
           <span class="dot"></span><span class="dot"></span><span class="dot"></span>
        </div>
      </div>
    </div>

    <!-- Input Box & Nav -->
    <div class="bottom-sheet">
      <div class="input-area">
        <input type="text" class="chat-input" v-model="prompt" 
          placeholder="Ask AI about weather..." 
          @keyup.enter="sendMessage"
          :disabled="chatStore.loading" />
        <button class="send-btn" @click="sendMessage" :disabled="chatStore.loading">
          <span class="send-icon">➤</span>
        </button>
      </div>

      <div class="quick-chips">
        <button v-for="chip in quickChips" :key="chip" class="chip bg-glass" @click="handleChip(chip)">{{ chip }}</button>
      </div>
    </div>

    <BottomNav activeTab="ai" />
  </div>
</template>

<style scoped>
.view-ai {
  height: 100dvh;       /* fill full viewport directly — don't rely on parent */
  display: flex;
  flex-direction: column;
  color: white;
  position: relative;
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  background: rgba(30, 48, 70, 0.4);
  backdrop-filter: blur(8px);
  z-index: 10;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}

.back-btn {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
}

.title {
  font-size: 1.25rem;
  font-weight: 500;
}

.ai-badge {
  width: 32px;
  height: 32px;
  background: var(--surface-panel);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.chat-history {
  flex: 1;
  min-height: 0;        /* critical: allows flex child to shrink and scroll */
  overflow-y: auto;
  /* padding-bottom = bottom-sheet height (~90px) + bottom nav height (~76px) */
  padding: 1rem 1rem 170px 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  scroll-behavior: smooth;
}

.msg-wrapper {
  display: flex;
  max-width: 100%;
}

.msg-right {
  justify-content: flex-end;
}

.msg-left {
  justify-content: flex-start;
  align-items: flex-start;
  gap: 0.5rem;
}

.msg-bubble {
  padding: 1rem;
  border-radius: var(--radius-lg);
  font-size: 0.95rem;
  line-height: 1.5;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.user-bubble {
  background: rgba(74, 118, 185, 0.8);
  border: 1px solid rgba(255,255,255,0.1);
  border-bottom-right-radius: 4px;
}

.ai-icon-mini {
  width: 28px;
  height: 28px;
  background: var(--surface-panel);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.ai-bubble {
  border-top-left-radius: 4px;
  max-width: 250px;
}

.ai-widget {
  min-width: 220px;
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-xl);
  padding: 1rem 1.5rem;
}

.widget-accent {
  position: absolute;
  left: 0;
  top: 0; bottom: 0;
  width: 4px;
  background: #f59e0b;
}

.text-overline {
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.widget-temp {
  font-size: 2rem;
  font-weight: 500;
}

.widget-icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.widget-desc {
  font-size: 0.65rem;
  color: var(--text-muted);
}

.typing-indicator {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-lg);
  display: flex;
  gap: 0.25rem;
  align-items: center;
  border-top-left-radius: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  background: rgba(255,255,255,0.5);
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}
.dot:nth-child(1) { animation-delay: -0.32s; }
.dot:nth-child(2) { animation-delay: -0.16s; }

@keyframes typing {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.bottom-sheet {
  position: absolute;
  bottom: 76px;        /* BottomNav is ~76px tall, sit right above it */
  left: 0;
  right: 0;
  padding: 0.75rem 1rem 0.5rem;
  background: linear-gradient(to top, rgba(30,48,70,0.98) 70%, transparent 100%);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  z-index: 6;          /* above BottomNav z-index:5 */
}

.input-area {
  position: relative;
  background: var(--surface-panel);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  padding: 0.25rem;
}

.chat-input {
  flex: 1;
  background: transparent;
  border: none;
  color: white;
  padding: 0.75rem 1rem;
  outline: none;
  font-family: inherit;
  font-size: 0.95em;
}

.send-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--color-primary);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-right: 0.25rem;
}

.send-icon {
  font-size: 1rem;
  color: var(--text-dark);
}

.quick-chips {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 0.25rem;
}
.quick-chips::-webkit-scrollbar { display: none; }

.chip {
  white-space: nowrap;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-xl);
  border: none;
  color: var(--text-muted);
  font-size: 0.75rem;
  cursor: pointer;
}
.chip:hover {
  background: rgba(255,255,255,0.15);
  color: white;
}
</style>
