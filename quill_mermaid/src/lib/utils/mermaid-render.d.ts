import type { MermaidConfig } from 'mermaid';
export declare function renderMermaidInNode(node: HTMLElement, id: string, value: string, chart: HTMLElement, options?: Parameters<typeof renderMermaidChart>['3']): Promise<void>;
export interface MermaidChartRenderOptions {
    config?: MermaidConfig;
}
export declare function renderMermaidChart(id: string, value: string, chart: HTMLElement, { config, }?: MermaidChartRenderOptions): Promise<import("mermaid").RenderResult | null>;
//# sourceMappingURL=mermaid-render.d.ts.map