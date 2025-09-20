export interface HistroyInputOptions {
    maxStack: number;
    delay: number;
}
export interface HistroyStackItem {
    value: string;
    range: [number, number];
}
export interface HistroyStack {
    redo: HistroyStackItem[];
    undo: HistroyStackItem[];
}
export type EditorInputElement = HTMLTextAreaElement & {};
export declare class HistroyInput {
    el: EditorInputElement;
    options: HistroyInputOptions;
    lastRecorded: number;
    constructor(el: HTMLTextAreaElement & {}, options?: Partial<HistroyInputOptions>);
    resolveOptions(options?: Partial<HistroyInputOptions>): HistroyInputOptions;
    record(value: string, range: [number, number]): void;
    undo(): void;
    redo(): void;
}
//# sourceMappingURL=history-input.d.ts.map