/** localStorage that never throws; values fall back to memory when storage is unavailable. */
const memory = new Map<string, string | null>();
const listeners = new Set<() => void>();

export const storage = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return memory.get(key) ?? null;
    }
  },
  set(key: string, value: string | null) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      memory.set(key, value);
    }
    listeners.forEach((l) => l());
  },
  /** For useSyncExternalStore: this tab's writes and other tabs' storage events. */
  subscribe(listener: () => void) {
    listeners.add(listener);
    window.addEventListener('storage', listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', listener);
    };
  },
};
