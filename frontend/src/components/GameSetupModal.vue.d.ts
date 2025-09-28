declare const _default: import("vue").DefineComponent<{}, {
    $emit: typeof emit;
    $props: Partial<typeof props>;
    show: boolean;
    currentSubject: string;
    themes: unknown[];
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
export default _default;
declare const emit: (event: "close" | "subject-selected" | "theme-selected", ...args: any[]) => void;
declare const props: {
    readonly show: boolean;
    readonly currentSubject: string;
    readonly themes: unknown[];
};
