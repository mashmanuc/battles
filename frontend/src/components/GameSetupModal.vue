<template>
  <transition name="modal-fade">
    <div v-if="show" class="modal-overlay" @click.self="close">
      <div class="modal-container">
        <div class="modal-header">
          <h2>Налаштування гри</h2>
          <button class="close-btn" @click="close">&times;</button>
        </div>
        <div class="modal-body">
                              <div class="setting-group">
            <h4>1. Оберіть предмет</h4>
            <div class="subjects-grid">
              <button 
                v-for="subject in subjects"
                :key="subject.id"
                class="subject-btn"
                :class="{ active: selectedSubject === subject.id }"
                @click="selectSubject(subject.id)">
                {{ subject.name }}
              </button>
                        </div>
          </div>

          <div class="setting-group">
            <h4>2. Оберіть або знайдіть тему</h4>
            <input type="text" v-model="searchQuery" placeholder="Пошук теми..." class="search-input">
            <div class="themes-list">
              <button 
                v-for="theme in filteredThemes"
                :key="theme"
                class="theme-btn"
                @click="selectTheme(theme)">
                {{ theme }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  show: { type: Boolean, required: true },
  currentSubject: { type: String, required: true },
  themes: { type: Array, required: true }
});

const emit = defineEmits(['close', 'subject-selected', 'theme-selected']);

const subjects = ref([
  { id: 'm4', name: 'Математика 4' },
  { id: 'm5', name: 'Математика 5' },
  { id: 'm6', name: 'Математика 6' },
  { id: 'a7', name: 'Алгебра 7' },
  { id: 'g7', name: 'Геометрія 7' },
  { id: 'a8', name: 'Алгебра 8' },
  { id: 'g8', name: 'Геометрія 8' },
  { id: 'a9', name: 'Алгебра 9' },
  { id: 'g9', name: 'Геометрія 9' },
]);

const selectedSubject = ref(props.currentSubject);

const searchQuery = ref('');

const filteredThemes = computed(() => {
  if (!searchQuery.value) {
    return props.themes;
  }
  return props.themes.filter(theme => 
    theme.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

function selectSubject(subjectId) {
  selectedSubject.value = subjectId;
  searchQuery.value = ''; // Скидаємо пошук при зміні предмету
  emit('subject-selected', subjectId);
}

function selectTheme(theme) {
  emit('theme-selected', theme);
  close(); // Закриваємо модалку після вибору теми
}

function close() {
  emit('close');
}
</script>

<style scoped>
.modal-fade-enter-active, .modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from, .modal-fade-leave-to {
  opacity: 0;
}

.modal-overlay {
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

.modal-container {
  background: #2c3e50;
  padding: 30px;
  border-radius: 15px;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.modal-header h2 {
  color: #ecf0f1;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #ecf0f1;
  font-size: 2rem;
  cursor: pointer;
  line-height: 1;
}

.modal-body {
  color: #bdc3c7;
}

.setting-group {
  margin-bottom: 25px;
}

.setting-group h4 {
  margin-bottom: 15px;
  color: #95a5a6;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 5px;
}

.subjects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 10px;
}

.subject-btn {
  padding: 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ecf0f1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
}

.subject-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: #3498db;
}

.subject-btn.active {
  background: #3498db;
  color: white;
  font-weight: bold;
  border-color: #3498db;
}

.search-input {
  width: 100%;
  padding: 12px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  margin-bottom: 15px;
}

.themes-list {
  max-height: 200px;
  overflow-y: auto;
  padding-right: 10px; /* для скролбару */
}

.theme-btn {
  width: 100%;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #bdc3c7;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  text-align: left;
  margin-bottom: 5px;
}

.theme-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: #3498db;
  color: white;
}

/* Стилізація скролбару для тем */
.themes-list::-webkit-scrollbar {
  width: 6px;
}

.themes-list::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
}

.themes-list::-webkit-scrollbar-thumb {
  background-color: #3498db;
  border-radius: 10px;
}
</style>
