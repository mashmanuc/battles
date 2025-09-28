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
    }
    else {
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
            }
            catch (error) {
                console.error(`[Команда ${props.teamData.id}] Помилка завантаження зображення:`, error);
                taskImageData.value = null; // Скидаємо у разі помилки
            }
        }
        else {
            console.log(`[Команда ${props.teamData.id}] У завданні немає зображень.`);
        }
    }
}, { immediate: true }); // immediate: true, щоб спрацювало при першому завантаженні
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['task-container']} */ ;
/** @type {__VLS_StyleScopedClasses['task-container']} */ ;
/** @type {__VLS_StyleScopedClasses['task-container']} */ ;
/** @type {__VLS_StyleScopedClasses['task-image-container']} */ ;
/** @type {__VLS_StyleScopedClasses['team-area']} */ ;
/** @type {__VLS_StyleScopedClasses['team-area']} */ ;
/** @type {__VLS_StyleScopedClasses['team-1']} */ ;
/** @type {__VLS_StyleScopedClasses['team-name']} */ ;
/** @type {__VLS_StyleScopedClasses['team-2']} */ ;
/** @type {__VLS_StyleScopedClasses['team-name']} */ ;
/** @type {__VLS_StyleScopedClasses['team-1']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-fill']} */ ;
/** @type {__VLS_StyleScopedClasses['team-2']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-fill']} */ ;
/** @type {__VLS_StyleScopedClasses['task-container']} */ ;
/** @type {__VLS_StyleScopedClasses['team-1']} */ ;
/** @type {__VLS_StyleScopedClasses['submit-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['team-2']} */ ;
/** @type {__VLS_StyleScopedClasses['submit-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['submit-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['submit-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['feedback']} */ ;
/** @type {__VLS_StyleScopedClasses['feedback']} */ ;
/** @type {__VLS_StyleScopedClasses['feedback']} */ ;
/** @type {__VLS_StyleScopedClasses['answer-option']} */ ;
/** @type {__VLS_StyleScopedClasses['answer-option']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "team-area" },
    ...{ class: (`team-${__VLS_ctx.teamData.id}`) },
});
// @ts-ignore
[teamData,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "team-header" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "team-name" },
});
(__VLS_ctx.teamData.name);
// @ts-ignore
[teamData,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "score" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({});
(__VLS_ctx.teamData.score);
// @ts-ignore
[teamData,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "progress-container" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "progress-fill" },
    ...{ style: ({ width: __VLS_ctx.teamData.progress + '%' }) },
});
// @ts-ignore
[teamData,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "progress-text" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({});
(Math.round(__VLS_ctx.teamData.progress));
// @ts-ignore
[teamData,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "task-container" },
});
if (__VLS_ctx.task) {
    // @ts-ignore
    [task,];
    if (__VLS_ctx.taskImageData) {
        // @ts-ignore
        [taskImageData,];
        __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
            ...{ class: "task-image-container" },
        });
        __VLS_asFunctionalElement(__VLS_elements.img)({
            src: (__VLS_ctx.taskImageData),
            alt: "Зображення до завдання",
        });
        // @ts-ignore
        [taskImageData,];
    }
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "task-question" },
    });
    __VLS_asFunctionalDirective(__VLS_directives.vHtml)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.task.question_text.join('<br>')) }, null, null);
    // @ts-ignore
    [task,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "answer-options" },
    });
    if (__VLS_ctx.isMultipleChoice) {
        // @ts-ignore
        [isMultipleChoice,];
        for (const [option, index] of __VLS_getVForSourceType((__VLS_ctx.task.answer_options))) {
            // @ts-ignore
            [task,];
            __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
                key: (index),
                ...{ class: "answer-option" },
            });
            __VLS_asFunctionalElement(__VLS_elements.input)({
                type: "checkbox",
                id: (`team${__VLS_ctx.teamData.id}-opt${index}`),
                value: (index),
            });
            (__VLS_ctx.selectedAnswers);
            // @ts-ignore
            [teamData, selectedAnswers,];
            __VLS_asFunctionalElement(__VLS_elements.label, __VLS_elements.label)({
                for: (`team${__VLS_ctx.teamData.id}-opt${index}`),
            });
            __VLS_asFunctionalDirective(__VLS_directives.vHtml)(null, { ...__VLS_directiveBindingRestFields, value: (option.text.join('')) }, null, null);
            // @ts-ignore
            [teamData,];
        }
    }
    else {
        for (const [option, index] of __VLS_getVForSourceType((__VLS_ctx.task.answer_options))) {
            // @ts-ignore
            [task,];
            __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
                key: (index),
                ...{ class: "answer-option" },
            });
            __VLS_asFunctionalElement(__VLS_elements.input)({
                type: "radio",
                id: (`team${__VLS_ctx.teamData.id}-opt${index}`),
                name: (`team${__VLS_ctx.teamData.id}-answer`),
                value: (index),
            });
            (__VLS_ctx.selectedAnswer);
            // @ts-ignore
            [teamData, teamData, selectedAnswer,];
            __VLS_asFunctionalElement(__VLS_elements.label, __VLS_elements.label)({
                for: (`team${__VLS_ctx.teamData.id}-opt${index}`),
            });
            __VLS_asFunctionalDirective(__VLS_directives.vHtml)(null, { ...__VLS_directiveBindingRestFields, value: (option.text.join('')) }, null, null);
            // @ts-ignore
            [teamData,];
        }
    }
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (__VLS_ctx.submit) },
        ...{ class: "submit-btn" },
        disabled: (__VLS_ctx.isAnswered),
    });
    // @ts-ignore
    [submit, isAnswered,];
    (__VLS_ctx.isAnswered ? 'Очікуйте...' : 'Відправити');
    // @ts-ignore
    [isAnswered,];
}
else {
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "waiting-message" },
    });
}
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "feedback" },
    ...{ class: ({ show: __VLS_ctx.feedback.show, correct: __VLS_ctx.feedback.isCorrect, incorrect: !__VLS_ctx.feedback.isCorrect }) },
});
// @ts-ignore
[feedback, feedback, feedback,];
(__VLS_ctx.feedback.text);
// @ts-ignore
[feedback,];
/** @type {__VLS_StyleScopedClasses['team-area']} */ ;
/** @type {__VLS_StyleScopedClasses['team-header']} */ ;
/** @type {__VLS_StyleScopedClasses['team-name']} */ ;
/** @type {__VLS_StyleScopedClasses['score']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-container']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-fill']} */ ;
/** @type {__VLS_StyleScopedClasses['progress-text']} */ ;
/** @type {__VLS_StyleScopedClasses['task-container']} */ ;
/** @type {__VLS_StyleScopedClasses['task-image-container']} */ ;
/** @type {__VLS_StyleScopedClasses['task-question']} */ ;
/** @type {__VLS_StyleScopedClasses['answer-options']} */ ;
/** @type {__VLS_StyleScopedClasses['answer-option']} */ ;
/** @type {__VLS_StyleScopedClasses['answer-option']} */ ;
/** @type {__VLS_StyleScopedClasses['submit-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['waiting-message']} */ ;
/** @type {__VLS_StyleScopedClasses['feedback']} */ ;
/** @type {__VLS_StyleScopedClasses['show']} */ ;
/** @type {__VLS_StyleScopedClasses['correct']} */ ;
/** @type {__VLS_StyleScopedClasses['incorrect']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        ...props,
        ...{},
        ...{},
        selectedAnswer: selectedAnswer,
        selectedAnswers: selectedAnswers,
        feedback: feedback,
        taskImageData: taskImageData,
        isAnswered: isAnswered,
        isMultipleChoice: isMultipleChoice,
        submit: submit,
    }),
});
export default (await import('vue')).defineComponent({
    setup: () => ({
        ...props,
        ...{},
        ...{},
    }),
});
; /* PartiallyEnd: #4569/main.vue */
