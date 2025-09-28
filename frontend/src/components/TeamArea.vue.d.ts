declare const _default: import("vue").DefineComponent<{}, {
    $emit: typeof emit;
    $props: Partial<typeof props>;
    teamData: Record<string, any>;
    task: Record<string, any>;
    algeoName: string;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
export default _default;
declare const emit: (event: "answer-submitted" | "show-warning", ...args: any[]) => void;
declare const props: {
    readonly teamData: Record<string, any>;
    readonly task: Record<string, any>;
    readonly algeoName: string;
};
