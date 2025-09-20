import type { BlockEmbed as TypeBlockEmbed } from 'quill/blots/block';
import { HistroyInput } from '@/modules/history-input';
declare const BlockEmbed: typeof TypeBlockEmbed;
type MermaidChartNode = HTMLElement & {};
export type MermaidChartMode = 'edit' | 'chart';
export declare class MermaidChartFormat extends BlockEmbed {
    static tagName: string;
    static blotName: string;
    static className: any;
    static create(value: string): MermaidChartNode;
    static value(domNode: MermaidChartNode): string;
    textInput?: HistroyInput;
    mode: MermaidChartMode;
    domNode: MermaidChartNode;
    get id(): string;
    get text(): string | undefined;
    getChart(): HTMLElement;
    getChartInner(): HTMLElement;
    getEditor(): HTMLElement;
    private bindInputEvent;
    private createEditor;
    updatePreview(value: string): any;
    removeEditor(): void;
    changeMode(mode: MermaidChartMode): void;
}
export {};
//# sourceMappingURL=mermaid-chart.d.ts.map