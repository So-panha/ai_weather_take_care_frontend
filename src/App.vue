<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-container">
    <RouterView />
  </div>
</template>

<style>
/* Base app wrapper for consistent view dimensions, simulating mobile or responsive behavior */
.app-container {
  display: flex;
  flex-direction: column;
  height: 100dvh;       /* exact viewport height — enables absolute child positioning */
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
  background: var(--bg-primary);
}
</style>
