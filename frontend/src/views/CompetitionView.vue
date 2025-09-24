<template>
  <div class="competition-container">
    <Header />

    <div class="theme-selector" v-if="themes.length > 0">
      <label for="theme-select">Оберіть тему:</label>
      <select id="theme-select" v-model="selectedTheme" @change="loadTest">
        <option disabled value="">Будь ласка, оберіть тему</option>
        <option v-for="theme in themes" :key="theme" :value="theme">
          {{ theme }}
        </option>
      </select>
    </div>

    <div class="main-content">
      <TeamArea :team-data="team1" :task="team1.currentTask" @answer-submitted="handleAnswer" />
      <TeamArea :team-data="team2" :task="team2.currentTask" @answer-submitted="handleAnswer" />
    </div>

    <div class="start-section" v-if="selectedTheme && !gameState.isActive">
      <button @click="startGame" class="start-btn">🚀 Розпочати гру</button>
    </div>

    <div v-if="gameState.winner" class="victory-message">
      🏆 Перемогла Команда {{ gameState.winner }}! 🏆
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import Header from '@/components/Header.vue';
import TeamArea from '@/components/TeamArea.vue';
import { getTestThemes, getFullTest } from '@/services/api.js';

const themes = ref([]);
const selectedTheme = ref('');
const currentTest = ref([]);
const algeoName = 'g8'; // Поки що жорстко задаємо 'g8'

const gameState = reactive({
  isActive: false,
  winner: null,
});

// Індекси поточних завдань для кожної команди
const taskIndices = reactive({ team1: -1, team2: -1 });

const team1 = reactive({
  id: 1,
  name: '🔵 Команда 1',
  score: 0,
  progress: 0,
  currentTask: null,
});

const team2 = reactive({
  id: 2,
  name: '🔴 Команда 2',
  score: 0,
  progress: 0,
  currentTask: null,
});


onMounted(async () => {
  try {
    themes.value = await getTestThemes(algeoName);
  } catch (error) {
    console.error('Помилка завантаження тем:', error);
  }
});

async function loadTest() {
  if (!selectedTheme.value) return;
  try {
    currentTest.value = await getFullTest(algeoName, selectedTheme.value);
    // Скидаємо стан гри при виборі нової теми
    resetGame();
  } catch (error) {
    console.error('Помилка завантаження тесту:', error);
  }
}

function resetGame() {
  gameState.isActive = false;
  gameState.winner = null;
  team1.score = 0; team1.progress = 0; team1.currentTask = null; taskIndices.team1 = -1;
  team2.score = 0; team2.progress = 0; team2.currentTask = null; taskIndices.team2 = -1;
}

function startGame() {
  if (currentTest.value.length === 0) {
    alert('Тест не завантажено або порожній!');
    return;
  }
  gameState.isActive = true;
  assignNewTask(1);
  assignNewTask(2);
}

function assignNewTask(teamId) {
  const team = teamId === 1 ? team1 : team2;
  const teamIndexKey = `team${teamId}`;
  
  taskIndices[teamIndexKey]++;
  
  if (taskIndices[teamIndexKey] < currentTest.value.length) {
    team.currentTask = currentTest.value[taskIndices[teamIndexKey]];
  } else {
    team.currentTask = { question_text: ['Всі завдання виконано!'], answer_options: [] };
    // Можна додати логіку завершення гри для однієї команди
  }
}

function handleAnswer({ teamId, answer }) {
  if (!gameState.isActive) return;

  const team = teamId === 1 ? team1 : team2;
  const correctAnswerIndex = team.currentTask.correct_answer_indices[0];

  const isCorrect = parseInt(answer, 10) === correctAnswerIndex;

  if (isCorrect) {
    team.score += 10;
    team.progress += 100 / currentTest.value.length;
    if (team.progress >= 100) {
      team.progress = 100;
      gameState.winner = teamId;
      gameState.isActive = false;
    }
  }

  if (gameState.isActive) {
    assignNewTask(teamId);
  }
}
</script>

<style scoped>
.theme-selector {
  padding: 20px;
  text-align: center;
  background: rgba(0, 0, 0, 0.1);
}

.theme-selector label {
  margin-right: 10px;
  font-size: 1.1rem;
}

.theme-selector select {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.competition-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.start-section {
  text-align: center;
  padding: 40px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.start-btn {
  padding: 20px 60px;
  font-size: 1.5rem;
  font-weight: bold;
  background: linear-gradient(45deg, #4caf50, #8bc34a);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 2px;
  box-shadow: 0 8px 30px rgba(76, 175, 80, 0.4);
}

.start-btn:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(76, 175, 80, 0.6);
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
}
</style>
