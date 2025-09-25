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
      <TeamArea :team-data="team1" :task="team1.currentTask" :algeo-name="algeoName" @answer-submitted="handleAnswer" @show-warning="(msg) => showModalForTeam(1, msg, 'Увага!')" />
      <TeamArea :team-data="team2" :task="team2.currentTask" :algeo-name="algeoName" @answer-submitted="handleAnswer" @show-warning="(msg) => showModalForTeam(2, msg, 'Увага!')" />
    </div>

    <div class="start-section" v-if="selectedTheme && !gameState.isActive">
      <button @click="startGame" class="start-btn">🚀 Розпочати гру</button>
    </div>

    <!-- Окреме модальне вікно для Команди 1 -->
    <Modal 
      :show="modal1State.show"
      :title="modal1State.title"
      :message="modal1State.message"
      @close="modal1State.show = false"
    />

    <!-- Окреме модальне вікно для Команди 2 -->
    <Modal 
      :show="modal2State.show"
      :title="modal2State.title"
      :message="modal2State.message"
      @close="modal2State.show = false"
    />

  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import Header from '@/components/Header.vue';
import TeamArea from '@/components/TeamArea.vue';
import Modal from '@/components/Modal.vue';
import { getTestThemes, getFullTest } from '@/services/api.js';

const themes = ref([]);
const selectedTheme = ref('');
const team1Test = ref([]); // Окремий тест для команди 1
const team2Test = ref([]); // Окремий тест для команди 2
const algeoName = 'a8'; // Повертаємо для тесту, бо для m6, ймовірно, немає даних

const gameState = reactive({ isActive: false });

// Окремі стани для модальних вікон кожної команди
const modal1State = reactive({ show: false, title: '', message: '' });
const modal2State = reactive({ show: false, title: '', message: '' });

const taskIndices = reactive({ team1: -1, team2: -1 });

const team1 = reactive({ id: 1, name: '🔵 Команда 1', score: 0, progress: 0, currentTask: null });
const team2 = reactive({ id: 2, name: '🔴 Команда 2', score: 0, progress: 0, currentTask: null });

// Функція для перемішування масиву (алгоритм Фішера-Єйтса)
// Повертає новий перемішаний масив
function shuffleArray(array) {
  const newArray = [...array]; // Створюємо копію
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

onMounted(async () => {
  try {
    themes.value = await getTestThemes(algeoName);
  } catch (error) {
    console.error('Помилка завантаження тем:', error);
    themes.value = []; // У разі помилки гарантуємо порожній масив
  }
});

async function loadTest() {
  if (!selectedTheme.value) return;
  try {
    const testData = await getFullTest(algeoName, selectedTheme.value);
    // Створюємо дві незалежні перемішані копії
    team1Test.value = shuffleArray(testData);
    team2Test.value = shuffleArray(testData);
    resetGame();
  } catch (error) {
    console.error('Помилка завантаження тесту:', error);
  }
}

function resetGame() {
  gameState.isActive = false;
  modal1State.show = false;
  modal2State.show = false;
  team1.score = 0; team1.progress = 0; team1.currentTask = null; taskIndices.team1 = -1;
  team2.score = 0; team2.progress = 0; team2.currentTask = null; taskIndices.team2 = -1;
  // Не очищуємо тести, вони вже завантажені для нової гри
}

function startGame() {
  if (team1Test.value.length === 0) { // Перевіряємо, чи завантажено тест
    alert('Тест не завантажено або порожній!');
    return;
  }
  gameState.isActive = true;
  assignNewTask(1);
  assignNewTask(2);
}

function assignNewTask(teamId) {
  const team = teamId === 1 ? team1 : team2;
  const test = teamId === 1 ? team1Test.value : team2Test.value;
  const teamIndexKey = `team${teamId}`;
  
  taskIndices[teamIndexKey]++;
  
  if (taskIndices[teamIndexKey] < test.length) {
    team.currentTask = test[taskIndices[teamIndexKey]];
  } else {
    team.currentTask = null; // Завдання скінчились
    showModalForTeam(teamId, 'Всі завдання виконано!', 'Тест завершено');
  }
}

function handleAnswer({ teamId, answer }) {
  if (!gameState.isActive) return;

  const team = teamId === 1 ? team1 : team2;
  const correctAnswerIndex = team.currentTask.correct_answer_indices[0];
  const isCorrect = parseInt(answer, 10) === correctAnswerIndex;

  if (isCorrect) {
    team.score += 10;
    // Довжина тесту однакова для обох команд
    team.progress += 100 / team1Test.value.length;
    if (team.progress >= 100) {
      team.progress = 100;
      gameState.isActive = false;
      showModalForTeam(teamId, `Команда ${teamId} перемогла!`, '🏆 Вітаємо! 🏆');
      return; 
    }
  }

  if (gameState.isActive) {
    assignNewTask(teamId);
  }
}

function showModalForTeam(teamId, message, title = 'Повідомлення') {
  const modalState = teamId === 1 ? modal1State : modal2State;
  modalState.title = title;
  modalState.message = message;
  modalState.show = true;
}

</script>

<style scoped>
.theme-selector {
  padding: 20px;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 10;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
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
  overflow-x: hidden; /* Запобігаємо горизонтальному скролу */
}

.main-content {
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 20px;
}

.start-section {
  padding: 40px;
  text-align: center;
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

/* Адаптивність для мобільних пристроїв */
@media (max-width: 768px) {
  .main-content {
    flex-direction: column; /* Ставимо команди одна під одною */
    padding: 10px; /* Зменшуємо відступи на мобільних */
    gap: 10px;
  }

  .start-btn {
    padding: 15px 30px;
    font-size: 1.2rem;
  }
}
</style>
