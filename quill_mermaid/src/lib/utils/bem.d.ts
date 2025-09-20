export declare const createBEM: (n: string, b: string) => {
    /** n-b */
    b: () => string;
    /** n-b__e */
    be: (e?: string) => string;
    /** n-b--m */
    bm: (m?: string) => string;
    /** n-b__e--m */
    bem: (e?: string, m?: string) => string;
    /** n-s */
    ns: (s?: string) => string;
    /** n-b-s */
    bs: (s?: string) => string;
    /** --n-v */
    cv: (v?: string) => string;
    /** is-n */
    is: (n: string) => string;
};
export declare const bem: {
    /** n-b */
    b: () => string;
    /** n-b__e */
    be: (e?: string) => string;
    /** n-b--m */
    bm: (m?: string) => string;
    /** n-b__e--m */
    bem: (e?: string, m?: string) => string;
    /** n-s */
    ns: (s?: string) => string;
    /** n-b-s */
    bs: (s?: string) => string;
    /** --n-v */
    cv: (v?: string) => string;
    /** is-n */
    is: (n: string) => string;
};
//# sourceMappingURL=bem.d.ts.map