interface ScrollHandle {
    scrollHandler: [HTMLElement, (e: Event) => void][];
}
export declare function addScrollEvent(this: ScrollHandle, dom: HTMLElement, handle: (e: Event) => void): void;
export declare function clearScrollEvent(this: ScrollHandle): void;
export {};
//# sourceMappingURL=scroll.d.ts.map