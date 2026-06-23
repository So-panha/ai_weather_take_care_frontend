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
  min-height: 100dvh;   /* min viewport height */
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  position: relative;
  /* Natural scrolling on the body is better for PWA feel on most browsers */
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
  background: var(--bg-primary);
}
</style>
