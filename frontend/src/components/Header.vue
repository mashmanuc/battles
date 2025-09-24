<template>
  <header class="header">
    <h1>🧮 Математичний батл</h1>
    <div class="timer">⏱️ Час: <span id="timer">{{ formattedTime }}</span></div>
    <div>Перший до 100% - переможець!</div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';

// Поки що просто статичний час для прикладу
const timeInSeconds = ref(900);

const formattedTime = computed(() => {
  const minutes = Math.floor(timeInSeconds.value / 60);
  const seconds = timeInSeconds.value % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
});
</script>

<style scoped>
.header {
  text-align: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  color: white;
}

.header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.timer {
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffeb3b;
  margin-bottom: 10px;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 2rem;
  }
}
</style>
