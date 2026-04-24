<template>
  <div class="app-shell splash">
    <div class="center">
      <h1 class="logo">Medieco</h1>
      <p class="tagline">Your Health Ecosystem</p>

      <button @click="goHome">Enter</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function goHome() {
  router.push('/home')
}
</script>

<style scoped>
.splash {
  display: flex;
  align-items: center;
  justify-content: center;
}

.center {
  text-align: center;
}

.logo {
  font-size: 36px;
  color: #1fb6a6;
}

.tagline {
  color: #666;
  margin-bottom: 20px;
}

button {
  padding: 12px 24px;
  border: none;
  background: #1fb6a6;
  color: white;
  border-radius: 12px;
}
</style>