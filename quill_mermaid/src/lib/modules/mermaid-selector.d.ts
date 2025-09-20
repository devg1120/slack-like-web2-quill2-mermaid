import type { MermaidChartFormat } from '@/formats';
import type Quill from 'quill';
import type { HistroyInputOptions } from './history-input';
export interface MermaidSelectorOptions {
    onDestroy: () => void;
    onRemove: (blot: MermaidChartFormat) => Promise<boolean> | boolean;
    onEdit: (blot: MermaidChartFormat, isEnter: boolean) => void;
    template: Record<string, string>;
}
export declare class MermaidSelector {
    #private;
    quill: Quill;
    mermaidBlot: MermaidChartFormat;
    scrollHandler: [HTMLElement, (e: Event) => void][];
    options: MermaidSelectorOptions;
    root: HTMLElement | null;
    selector?: HTMLElement;
    resizeOb?: ResizeObserver;
    histroyStackOptions?: Partial<HistroyInputOptions>;
    constructor(quill: Quill, mermaidBlot: MermaidChartFormat, options: Partial<MermaidSelectorOptions>, histroyStackOptions?: Partial<HistroyInputOptions>);
    resolveOptions(options?: Partial<MermaidSelectorOptions>): {
        onDestroy: () => void;
        onRemove: () => false;
        onEdit: () => void;
        template: any;
    } & Partial<MermaidSelectorOptions>;
    addContainer(classes: string): HTMLDivElement | undefined;
    update(): void;
    createSelector(): void;
    destroy(): void;
}
//# sourceMappingURL=mermaid-selector.d.ts.map