import { ref, computed } from 'vue';
// Поки що просто статичний час для прикладу
const timeInSeconds = ref(900);
const formattedTime = computed(() => {
    const minutes = Math.floor(timeInSeconds.value / 60);
    const seconds = timeInSeconds.value % 60;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['header']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.header, __VLS_elements.header)({
    ...{ class: "header" },
});
__VLS_asFunctionalElement(__VLS_elements.h1, __VLS_elements.h1)({});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "timer" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
    id: "timer",
});
(__VLS_ctx.formattedTime);
// @ts-ignore
[formattedTime,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({});
/** @type {__VLS_StyleScopedClasses['header']} */ ;
/** @type {__VLS_StyleScopedClasses['timer']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        formattedTime: formattedTime,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
