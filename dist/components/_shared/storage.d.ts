export declare const storage: {
    get(key: string): string | null;
    set(key: string, value: string | null): void;
    /** For useSyncExternalStore: this tab's writes and other tabs' storage events. */
    subscribe(listener: () => void): () => void;
};
