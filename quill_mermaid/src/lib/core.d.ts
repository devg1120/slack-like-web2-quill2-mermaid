import type { MermaidSelectorOptions } from '@/modules';
import type { HistroyInputOptions } from './modules/history-input';
import { MermaidChartFormat } from '@/formats';
import { MermaidSelector } from '@/modules';
import Quill from 'quill';
export interface QuillMermaidOptions {
    histroyStackOptions: Partial<HistroyInputOptions>;
    selectorOptions: Partial<MermaidSelectorOptions>;
}
export declare class QuillMermaid {
    quill: Quill;
    static register(): void;
    mermaidBlot?: MermaidChartFormat;
    mermaidSelector?: MermaidSelector;
    options: QuillMermaidOptions;
    constructor(quill: Quill, options?: Partial<QuillMermaidOptions>);
    resolveOptions(options?: Partial<QuillMermaidOptions>): QuillMermaidOptions;
    updateMermaidSelector(mermaidBlot: MermaidChartFormat): void;
    destroyMermaidSelector(): void;
}
//# sourceMappingURL=core.d.ts.map