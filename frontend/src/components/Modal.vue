<template>
  <div v-if="show" class="modal-backdrop" @click.self="close">
    <div class="modal-content">
      <header class="modal-header">
        <slot name="header">
          <h2>{{ title }}</h2>
        </slot>
        <button @click="close" class="close-btn">&times;</button>
      </header>
      <section class="modal-body">
        <slot>
          <p>{{ message }}</p>
        </slot>
      </section>
      <footer class="modal-footer">
        <slot name="footer">
          <button @click="close" class="ok-btn">OK</button>
        </slot>
      </footer>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: 'Повідомлення' },
  message: { type: String, default: '' },
});

const emit = defineEmits(['close']);

function close() {
  emit('close');
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: linear-gradient(145deg, #4e54c8, #8f94fb);
  color: white;
  padding: 25px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  width: 90%;
  max-width: 500px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 15px;
  margin-bottom: 15px;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.8rem;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.2);
}

.close-btn {
  background: none;
  border: none;
  font-size: 2.5rem;
  color: white;
  cursor: pointer;
  line-height: 1;
}

.modal-body {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 20px;
}

.ok-btn {
  background: #4caf50;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}

.ok-btn:hover {
  background: #45a049;
  transform: translateY(-2px);
}
</style>
