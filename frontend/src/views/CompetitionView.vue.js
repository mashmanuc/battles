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
    }
    catch (error) {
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
    }
    catch (error) {
        console.error('loadTest: Критична помилка під час завантаження тесту:', error);
        showModalForTeam(1, `Сталася помилка під час завантаження тесту. Деталі в консолі.`, 'Помилка мережі');
    }
}
function resetGame() {
    gameState.isActive = false;
    modal1State.show = false;
    modal2State.show = false;
    team1.score = 0;
    team1.progress = 0;
    team1.currentTask = null;
    taskIndices.team1 = -1;
    team2.score = 0;
    team2.progress = 0;
    team2.currentTask = null;
    taskIndices.team2 = -1;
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
    }
    else {
        team.currentTask = null; // Завдання скінчились
        showModalForTeam(teamId, 'Всі завдання виконано!', 'Тест завершено');
    }
}
function handleAnswer({ teamId, answer, isMultiple }) {
    if (!gameState.isActive)
        return;
    const team = teamId === 1 ? team1 : team2;
    let isCorrect;
    if (isMultiple) {
        // Для завдань з кількома правильними відповідями
        const correctAnswers = [...team.currentTask.correct_answer_indices].sort();
        const userAnswers = Array.isArray(answer) ? [...answer].sort() : [answer].sort();
        isCorrect = JSON.stringify(userAnswers) === JSON.stringify(correctAnswers);
    }
    else {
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
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['settings-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['theme-selector']} */ ;
/** @type {__VLS_StyleScopedClasses['theme-selector']} */ ;
/** @type {__VLS_StyleScopedClasses['start-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['main-content']} */ ;
/** @type {__VLS_StyleScopedClasses['start-btn']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "competition-container" },
});
/** @type {[typeof Header, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(Header, new Header({}));
const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "setup-controls" },
});
__VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.showSetupModal = true;
            // @ts-ignore
            [showSetupModal,];
        } },
    ...{ class: "settings-btn" },
    title: "Змінити предмет",
});
if (__VLS_ctx.selectedTheme) {
    // @ts-ignore
    [selectedTheme,];
    __VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({});
    __VLS_asFunctionalElement(__VLS_elements.strong, __VLS_elements.strong)({});
    (__VLS_ctx.selectedTheme);
    // @ts-ignore
    [selectedTheme,];
}
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "main-content" },
});
/** @type {[typeof TeamArea, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(TeamArea, new TeamArea({
    ...{ 'onAnswerSubmitted': {} },
    ...{ 'onShowWarning': {} },
    teamData: (__VLS_ctx.team1),
    task: (__VLS_ctx.team1.currentTask),
    algeoName: (__VLS_ctx.algeoName),
}));
const __VLS_5 = __VLS_4({
    ...{ 'onAnswerSubmitted': {} },
    ...{ 'onShowWarning': {} },
    teamData: (__VLS_ctx.team1),
    task: (__VLS_ctx.team1.currentTask),
    algeoName: (__VLS_ctx.algeoName),
}, ...__VLS_functionalComponentArgsRest(__VLS_4));
let __VLS_7;
let __VLS_8;
const __VLS_9 = ({ answerSubmitted: {} },
    { onAnswerSubmitted: (__VLS_ctx.handleAnswer) });
const __VLS_10 = ({ showWarning: {} },
    { onShowWarning: ((msg) => __VLS_ctx.showModalForTeam(1, msg, 'Увага!')) });
// @ts-ignore
[team1, team1, algeoName, handleAnswer, showModalForTeam,];
var __VLS_6;
/** @type {[typeof TeamArea, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(TeamArea, new TeamArea({
    ...{ 'onAnswerSubmitted': {} },
    ...{ 'onShowWarning': {} },
    teamData: (__VLS_ctx.team2),
    task: (__VLS_ctx.team2.currentTask),
    algeoName: (__VLS_ctx.algeoName),
}));
const __VLS_13 = __VLS_12({
    ...{ 'onAnswerSubmitted': {} },
    ...{ 'onShowWarning': {} },
    teamData: (__VLS_ctx.team2),
    task: (__VLS_ctx.team2.currentTask),
    algeoName: (__VLS_ctx.algeoName),
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
let __VLS_15;
let __VLS_16;
const __VLS_17 = ({ answerSubmitted: {} },
    { onAnswerSubmitted: (__VLS_ctx.handleAnswer) });
const __VLS_18 = ({ showWarning: {} },
    { onShowWarning: ((msg) => __VLS_ctx.showModalForTeam(2, msg, 'Увага!')) });
// @ts-ignore
[algeoName, handleAnswer, showModalForTeam, team2, team2,];
var __VLS_14;
if (__VLS_ctx.selectedTheme && !__VLS_ctx.gameState.isActive) {
    // @ts-ignore
    [selectedTheme, gameState,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "start-section" },
    });
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (__VLS_ctx.startGame) },
        ...{ class: "start-btn" },
    });
    // @ts-ignore
    [startGame,];
}
/** @type {[typeof Modal, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(Modal, new Modal({
    ...{ 'onClose': {} },
    show: (__VLS_ctx.modal1State.show),
    title: (__VLS_ctx.modal1State.title),
    message: (__VLS_ctx.modal1State.message),
}));
const __VLS_21 = __VLS_20({
    ...{ 'onClose': {} },
    show: (__VLS_ctx.modal1State.show),
    title: (__VLS_ctx.modal1State.title),
    message: (__VLS_ctx.modal1State.message),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
let __VLS_23;
let __VLS_24;
const __VLS_25 = ({ close: {} },
    { onClose: (...[$event]) => {
            __VLS_ctx.modal1State.show = false;
            // @ts-ignore
            [modal1State, modal1State, modal1State, modal1State,];
        } });
var __VLS_22;
/** @type {[typeof Modal, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(Modal, new Modal({
    ...{ 'onClose': {} },
    show: (__VLS_ctx.modal2State.show),
    title: (__VLS_ctx.modal2State.title),
    message: (__VLS_ctx.modal2State.message),
}));
const __VLS_28 = __VLS_27({
    ...{ 'onClose': {} },
    show: (__VLS_ctx.modal2State.show),
    title: (__VLS_ctx.modal2State.title),
    message: (__VLS_ctx.modal2State.message),
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
let __VLS_30;
let __VLS_31;
const __VLS_32 = ({ close: {} },
    { onClose: (...[$event]) => {
            __VLS_ctx.modal2State.show = false;
            // @ts-ignore
            [modal2State, modal2State, modal2State, modal2State,];
        } });
var __VLS_29;
/** @type {[typeof GameSetupModal, ]} */ ;
// @ts-ignore
const __VLS_34 = __VLS_asFunctionalComponent(GameSetupModal, new GameSetupModal({
    ...{ 'onClose': {} },
    ...{ 'onSubjectSelected': {} },
    ...{ 'onThemeSelected': {} },
    show: (__VLS_ctx.showSetupModal),
    currentSubject: (__VLS_ctx.algeoName),
    themes: (__VLS_ctx.themes),
}));
const __VLS_35 = __VLS_34({
    ...{ 'onClose': {} },
    ...{ 'onSubjectSelected': {} },
    ...{ 'onThemeSelected': {} },
    show: (__VLS_ctx.showSetupModal),
    currentSubject: (__VLS_ctx.algeoName),
    themes: (__VLS_ctx.themes),
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
let __VLS_37;
let __VLS_38;
const __VLS_39 = ({ close: {} },
    { onClose: (...[$event]) => {
            __VLS_ctx.showSetupModal = false;
            // @ts-ignore
            [showSetupModal, showSetupModal, algeoName, themes,];
        } });
const __VLS_40 = ({ subjectSelected: {} },
    { onSubjectSelected: (__VLS_ctx.handleSubjectSelection) });
const __VLS_41 = ({ themeSelected: {} },
    { onThemeSelected: (__VLS_ctx.handleThemeSelection) });
// @ts-ignore
[handleSubjectSelection, handleThemeSelection,];
var __VLS_36;
/** @type {__VLS_StyleScopedClasses['competition-container']} */ ;
/** @type {__VLS_StyleScopedClasses['setup-controls']} */ ;
/** @type {__VLS_StyleScopedClasses['settings-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['main-content']} */ ;
/** @type {__VLS_StyleScopedClasses['start-section']} */ ;
/** @type {__VLS_StyleScopedClasses['start-btn']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        Header: Header,
        TeamArea: TeamArea,
        Modal: Modal,
        GameSetupModal: GameSetupModal,
        themes: themes,
        selectedTheme: selectedTheme,
        algeoName: algeoName,
        gameState: gameState,
        showSetupModal: showSetupModal,
        modal1State: modal1State,
        modal2State: modal2State,
        team1: team1,
        team2: team2,
        handleSubjectSelection: handleSubjectSelection,
        handleThemeSelection: handleThemeSelection,
        startGame: startGame,
        handleAnswer: handleAnswer,
        showModalForTeam: showModalForTeam,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
