<template>
  <div class="competition-container">
    <Header />

            <div class="setup-controls">
      <button @click="showSetupModal = true" class="settings-btn" title="Змінити предмет">⚙️</button>
      <span v-if="selectedTheme">Обрана тема: <strong>{{ selectedTheme }}</strong></span>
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

    <GameSetupModal 
      :show="showSetupModal" 
      :current-subject="algeoName"
      :themes="themes"
      @close="showSetupModal = false" 
      @subject-selected="handleSubjectSelection"
      @theme-selected="handleThemeSelection"
    />

  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import Header from '@/components/Header.vue';
import TeamArea from '@/components/TeamArea.vue';
import Modal from '@/components/Modal.vue';
import GameSetupModal from '@/components/GameSetupModal.vue';
import { getTestThemes, getFullTest } from '@/services/api.js';

const themes = ref([]);
const selectedTheme = ref('');
const team1Test = ref([]); // Окремий тест для команди 1
const team2Test = ref([]); // Окремий тест для команди 2
const algeoName = ref('g8'); // Робимо реактивним

const gameState = reactive({ isActive: false });
const showSetupModal = ref(true); // Показуємо модалку при старті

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

async function loadThemesForSubject(subject) {
  try {
    themes.value = await getTestThemes(subject);
    selectedTheme.value = ''; // Скидаємо обрану тему
  } catch (error) {
    console.error(`Помилка завантаження тем для ${subject}:`, error);
    themes.value = [];
  }
}

function handleSubjectSelection(subjectId) {
  algeoName.value = subjectId;
  loadThemesForSubject(subjectId);
}

function handleThemeSelection(theme) {
  selectedTheme.value = theme;
  loadTest(); // Завантажуємо тест одразу після вибору
}

onMounted(() => {
  loadThemesForSubject(algeoName.value);
});

async function loadTest() {
  if (!selectedTheme.value) {
    console.log('loadTest: не обрано тему, вихід.');
    return;
  }
  console.log(`loadTest: Запит на завантаження тесту для предмету '${algeoName.value}' та теми '${selectedTheme.value}'`);
  try {
    const testData = await getFullTest(algeoName.value, selectedTheme.value);
    console.log('loadTest: Отримано дані тесту від API:', testData);

    if (!testData || testData.length === 0) {
      console.warn('loadTest: Увага! API повернув порожній або невалідний масив завдань.');
      // Покажемо користувачу помилку
      showModalForTeam(1, `Для теми "${selectedTheme.value}" не знайдено завдань.`, 'Помилка завантаження');
      team1Test.value = [];
      team2Test.value = [];
      return;
    }

    // Створюємо дві незалежні перемішані копії
    team1Test.value = shuffleArray(testData);
    team2Test.value = shuffleArray(testData);
    console.log('loadTest: Тест успішно завантажено та перемішано.');
    resetGame();
  } catch (error) {
    console.error('loadTest: Критична помилка під час завантаження тесту:', error);
    showModalForTeam(1, `Сталася помилка під час завантаження тесту. Деталі в консолі.`, 'Помилка мережі');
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

function handleAnswer({ teamId, answer, isMultiple }) {
  if (!gameState.isActive) return;

  const team = teamId === 1 ? team1 : team2;
  let isCorrect;

  if (isMultiple) {
    // Для завдань з кількома правильними відповідями
    const correctAnswers = [...team.currentTask.correct_answer_indices].sort();
    const userAnswers = Array.isArray(answer) ? [...answer].sort() : [answer].sort();
    isCorrect = JSON.stringify(userAnswers) === JSON.stringify(correctAnswers);
  } else {
    // Для завдань з однією правильною відповіддю
    const correctAnswerIndex = team.currentTask.correct_answer_indices[0];
    isCorrect = parseInt(answer, 10) === correctAnswerIndex;
  }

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
.setup-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.1);
}

.settings-btn {
  background: none;
  border: 2px solid rgba(255, 255, 255, 0.5);
  color: white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.settings-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
}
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
