<template>
  <div class="team-area" :class="`team-${teamData.id}`">
    <div class="team-header">
      <div class="team-name">{{ teamData.name }}</div>
      <div class="score">Рахунок: <span>{{ teamData.score }}</span></div>
    </div>

    <div class="progress-container">
      <div class="progress-fill" :style="{ width: teamData.progress + '%' }"></div>
      <div class="progress-text">Прогрес: <span>{{ Math.round(teamData.progress) }}%</span></div>
    </div>

    <div class="task-container">
      <template v-if="task">
                        <div v-if="taskImageData" class="task-image-container">
          <img :src="taskImageData" alt="Зображення до завдання">
        </div>
        <div class="task-question" v-html="task.question_text.join('<br>')"></div>
        
        <div class="answer-options">
          <!-- Якщо кілька правильних відповідей - показуємо чекбокси -->
          <template v-if="isMultipleChoice">
            <div v-for="(option, index) in task.answer_options" :key="index" class="answer-option">
              <input type="checkbox" :id="`team${teamData.id}-opt${index}`" :value="index" v-model="selectedAnswers">
              <label :for="`team${teamData.id}-opt${index}`" v-html="option.text.join('')"></label>
            </div>
          </template>
          <!-- Якщо одна правильна відповідь - показуємо радіокнопки -->
          <template v-else>
            <div v-for="(option, index) in task.answer_options" :key="index" class="answer-option">
              <input type="radio" :id="`team${teamData.id}-opt${index}`" :name="`team${teamData.id}-answer`" :value="index" v-model="selectedAnswer">
              <label :for="`team${teamData.id}-opt${index}`" v-html="option.text.join('')"></label>
            </div>
          </template>
        </div>

        <button class="submit-btn" @click="submit" :disabled="isAnswered">{{ isAnswered ? 'Очікуйте...' : 'Відправити' }}</button>

      </template>
      <template v-else>
        <div class="waiting-message">Очікування завдання...</div>
      </template>
    </div>

    <div class="feedback" :class="{ show: feedback.show, correct: feedback.isCorrect, incorrect: !feedback.isCorrect }">
      {{ feedback.text }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue';
import { getTaskImage } from '@/services/api.js';

const props = defineProps({
  teamData: { type: Object, required: true },
  task: { type: Object, default: null },
  algeoName: { type: String, required: true }
});

const emit = defineEmits(['answer-submitted', 'show-warning']);

const selectedAnswer = ref(null); // Для радіокнопок (одна відповідь)
const selectedAnswers = ref([]); // Для чекбоксів (кілька відповідей)
const feedback = reactive({ show: false, text: '', isCorrect: false });
const taskImageData = ref(null); // Для зберігання Base64 даних зображення
const isAnswered = ref(false); // Блокуємо кнопку після відповіді

// Визначаємо, чи це завдання з кількома правильними відповідями
const isMultipleChoice = computed(() => {
  return props.task && props.task.correct_answer_indices && props.task.correct_answer_indices.length > 1;
});

function submit() {
  let userAnswer;
  let isCorrect;

  if (isMultipleChoice.value) {
    // Для завдань з кількома правильними відповідями
    if (selectedAnswers.value.length === 0) {
      emit('show-warning', 'Будь ласка, оберіть принаймні один варіант відповіді!');
      return;
    }
    userAnswer = selectedAnswers.value.map(ans => parseInt(ans, 10)).sort();
    const correctAnswers = [...props.task.correct_answer_indices].sort();
    isCorrect = JSON.stringify(userAnswer) === JSON.stringify(correctAnswers);
  } else {
    // Для завдань з однією правильною відповіддю
    if (selectedAnswer.value === null) {
      emit('show-warning', 'Будь ласка, оберіть варіант відповіді!');
      return;
    }
    userAnswer = parseInt(selectedAnswer.value, 10);
    isCorrect = userAnswer === props.task.correct_answer_indices[0];
  }
  
  // Повідомляємо батька про відповідь
  isAnswered.value = true; // Блокуємо кнопку
  emit('answer-submitted', { 
    teamId: props.teamData.id, 
    answer: userAnswer,
    isMultiple: isMultipleChoice.value
  });

  // Миттєвий фідбек для користувача
  showFeedback(isCorrect);
}

function showFeedback(isCorrect) {
  feedback.isCorrect = isCorrect;
  feedback.text = isCorrect ? '✓ Правильно!' : '✗ Неправильно';
  feedback.show = true;
  setTimeout(() => {
    feedback.show = false;
  }, 2000);
}

// Відстежуємо зміни в завданні
watch(() => props.task, async (newTask) => {
  selectedAnswer.value = null;
  selectedAnswers.value = []; // Скидаємо масив для чекбоксів
  taskImageData.value = null;
  isAnswered.value = false; // Розблоковуємо кнопку для нового завдання

  if (newTask) {
    console.log(`[Команда ${props.teamData.id}] Нове завдання:`, newTask);
    // Якщо в новому завданні є question_images, завантажуємо перше зображення
    if (newTask && newTask.question_images && newTask.question_images.length > 0) {
      const imageId = newTask.question_images[0];
      console.log(`[Команда ${props.teamData.id}] Знайдено зображення з ID: ${imageId}. Завантажую...`);
      try {
        const response = await getTaskImage(props.algeoName, imageId);
        console.log(`[Команда ${props.teamData.id}] Отримано відповідь від API зображень:`, response);
        taskImageData.value = `data:${response.contentType};base64,${response.imageData}`;
        console.log(`[Команда ${props.teamData.id}] Сформовано Base64 рядок.`);
      } catch (error) {
        console.error(`[Команда ${props.teamData.id}] Помилка завантаження зображення:`, error);
        taskImageData.value = null; // Скидаємо у разі помилки
      }
    } else {
      console.log(`[Команда ${props.teamData.id}] У завданні немає зображень.`);
    }
  }
}, { immediate: true }); // immediate: true, щоб спрацювало при першому завантаженні

</script>

<style scoped>
/* Стилізація скролбару для Webkit-браузерів */
.task-container::-webkit-scrollbar {
  width: 8px;
}

.task-container::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.task-container::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.4);
  border-radius: 10px;
  border: 2px solid rgba(0, 0, 0, 0);
  background-clip: padding-box;
}

.task-container::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.6);
}

.task-image-container {
  margin-bottom: 15px;
  max-width: 100%;
}

.task-image-container img {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

/* ... (всі стилі з попередньої версії) ... */
.team-area { flex: 1; background: rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 30px; backdrop-filter: blur(10px); border: 2px solid rgba(255, 255, 255, 0.2); transition: all 0.3s ease; position: relative; overflow: hidden; }
.team-area.team-1 { border-left: 5px solid #4fc3f7; box-shadow: 0 0 30px rgba(79, 195, 247, 0.3); }
.team-area.team-2 { border-left: 5px solid #ff7043; box-shadow: 0 0 30px rgba(255, 112, 67, 0.3); }
.team-header { text-align: center; margin-bottom: 20px; }
.team-name { font-size: 1.8rem; font-weight: bold; margin-bottom: 10px; }
.team-1 .team-name { color: #4fc3f7; }
.team-2 .team-name { color: #ff7043; }
.score { font-size: 1.3rem; background: rgba(255, 255, 255, 0.2); padding: 8px 16px; border-radius: 15px; display: inline-block; }
.progress-container { margin: 20px 0; height: 80px; background: rgba(255, 255, 255, 0.1); border-radius: 40px; position: relative; overflow: hidden; border: 2px solid rgba(255, 255, 255, 0.2); }
.progress-fill { height: 100%; transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1); border-radius: 40px; position: relative; overflow: hidden; }
.team-1 .progress-fill { background: linear-gradient(45deg, #4fc3f7, #29b6f6); box-shadow: 0 0 20px rgba(79, 195, 247, 0.5); }
.team-2 .progress-fill { background: linear-gradient(45deg, #ff7043, #ff5722); box-shadow: 0 0 20px rgba(255, 112, 67, 0.5); }
.progress-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-weight: bold; font-size: 1.2rem; text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5); z-index: 2; }
.task-container {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 15px;
  padding: 25px;
  margin: 20px 0;
  min-height: 200px;
  max-height: 50vh; /* Обмежуємо максимальну висоту */
  overflow-y: auto; /* Додаємо скрол, якщо контент не вміщається */
  display: flex;
  flex-direction: column;
  /* justify-content: center; - прибираємо, щоб контент починався зверху */
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.task-question {
  font-size: 1.4rem;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.6;
  font-weight: 500;
  overflow-wrap: break-word; /* Дозволяємо перенос слів */
  white-space: normal; /* Гарантуємо перенос */
  word-break: break-word; /* Для сумісності */
}
.submit-btn { padding: 12px 30px; font-size: 1.1rem; font-weight: bold; border: none; border-radius: 25px; cursor: pointer; transition: all 0.3s ease; text-transform: uppercase; letter-spacing: 1px; margin-top: 20px; }
.team-1 .submit-btn { background: linear-gradient(45deg, #4fc3f7, #29b6f6); color: white; }
.team-2 .submit-btn { background: linear-gradient(45deg, #ff7043, #ff5722); color: white; }
.submit-btn:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3); }
.submit-btn:active { transform: translateY(0); }
.feedback { position: absolute; top: 10px; right: 10px; padding: 8px 15px; border-radius: 15px; font-weight: bold; opacity: 0; transition: all 0.3s ease; }
.feedback.correct { background: #4caf50; color: white; }
.feedback.incorrect { background: #f44336; color: white; }
.feedback.show { opacity: 1; animation: feedbackSlide 2s ease-out; }
@keyframes feedbackSlide { 0% { transform: translateX(100px); } 20% { transform: translateX(0); } 80% { transform: translateX(0); } 100% { transform: translateX(100px); opacity: 0; } }

.answer-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  align-items: flex-start;
}

.answer-option {
  background: rgba(255, 255, 255, 0.1);
  padding: 10px 15px;
  border-radius: 10px;
  width: 100%;
  cursor: pointer;
  transition: background 0.2s;
}

.answer-option label {
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

.answer-option input {
  margin-right: 10px;
}
</style>
