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
    return props.themes.filter(theme => theme.toLowerCase().includes(searchQuery.value.toLowerCase()));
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
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['modal-header']} */ ;
/** @type {__VLS_StyleScopedClasses['setting-group']} */ ;
/** @type {__VLS_StyleScopedClasses['subject-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['subject-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['theme-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['themes-list']} */ ;
/** @type {__VLS_StyleScopedClasses['themes-list']} */ ;
/** @type {__VLS_StyleScopedClasses['themes-list']} */ ;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.transition;
/** @type {[typeof __VLS_components.Transition, typeof __VLS_components.transition, typeof __VLS_components.Transition, typeof __VLS_components.transition, ]} */ ;
// @ts-ignore
Transition;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    name: "modal-fade",
}));
const __VLS_2 = __VLS_1({
    name: "modal-fade",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_4 } = __VLS_3.slots;
if (__VLS_ctx.show) {
    // @ts-ignore
    [show,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ onClick: (__VLS_ctx.close) },
        ...{ class: "modal-overlay" },
    });
    // @ts-ignore
    [close,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "modal-container" },
    });
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "modal-header" },
    });
    __VLS_asFunctionalElement(__VLS_elements.h2, __VLS_elements.h2)({});
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (__VLS_ctx.close) },
        ...{ class: "close-btn" },
    });
    // @ts-ignore
    [close,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "modal-body" },
    });
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "setting-group" },
    });
    __VLS_asFunctionalElement(__VLS_elements.h4, __VLS_elements.h4)({});
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "subjects-grid" },
    });
    for (const [subject] of __VLS_getVForSourceType((__VLS_ctx.subjects))) {
        // @ts-ignore
        [subjects,];
        __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.show))
                        return;
                    __VLS_ctx.selectSubject(subject.id);
                    // @ts-ignore
                    [selectSubject,];
                } },
            key: (subject.id),
            ...{ class: "subject-btn" },
            ...{ class: ({ active: __VLS_ctx.selectedSubject === subject.id }) },
        });
        // @ts-ignore
        [selectedSubject,];
        (subject.name);
    }
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "setting-group" },
    });
    __VLS_asFunctionalElement(__VLS_elements.h4, __VLS_elements.h4)({});
    __VLS_asFunctionalElement(__VLS_elements.input, __VLS_elements.input)({
        type: "text",
        value: (__VLS_ctx.searchQuery),
        placeholder: "Пошук теми...",
        ...{ class: "search-input" },
    });
    // @ts-ignore
    [searchQuery,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "themes-list" },
    });
    for (const [theme] of __VLS_getVForSourceType((__VLS_ctx.filteredThemes))) {
        // @ts-ignore
        [filteredThemes,];
        __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.show))
                        return;
                    __VLS_ctx.selectTheme(theme);
                    // @ts-ignore
                    [selectTheme,];
                } },
            key: (theme),
            ...{ class: "theme-btn" },
        });
        (theme);
    }
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['modal-overlay']} */ ;
/** @type {__VLS_StyleScopedClasses['modal-container']} */ ;
/** @type {__VLS_StyleScopedClasses['modal-header']} */ ;
/** @type {__VLS_StyleScopedClasses['close-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['modal-body']} */ ;
/** @type {__VLS_StyleScopedClasses['setting-group']} */ ;
/** @type {__VLS_StyleScopedClasses['subjects-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['subject-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['setting-group']} */ ;
/** @type {__VLS_StyleScopedClasses['search-input']} */ ;
/** @type {__VLS_StyleScopedClasses['themes-list']} */ ;
/** @type {__VLS_StyleScopedClasses['theme-btn']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        ...props,
        ...{},
        ...{},
        subjects: subjects,
        selectedSubject: selectedSubject,
        searchQuery: searchQuery,
        filteredThemes: filteredThemes,
        selectSubject: selectSubject,
        selectTheme: selectTheme,
        close: close,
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
