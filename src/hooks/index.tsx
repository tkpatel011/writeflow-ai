import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { HistoryEntry, ToolType } from '../types';
import * as storage from '../services/storageService';

// ===== useLocalStorage =====
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    return storage.getStorageItem(key, initialValue);
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue(prev => {
      const newValue = value instanceof Function ? value(prev) : value;
      storage.setStorageItem(key, newValue);
      return newValue;
    });
  }, [key]);

  return [storedValue, setValue];
}

// ===== useHistory =====
export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>(storage.getHistory);
  const [searchQuery, setSearchQuery] = useState('');
  const [toolFilter, setToolFilter] = useState<ToolType | undefined>();

  const refresh = useCallback(() => {
    setEntries(storage.getHistory());
  }, []);

  const addEntry = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    storage.addHistoryEntry(entry);
    refresh();
  }, [refresh]);

  const deleteEntry = useCallback((id: string) => {
    storage.deleteHistoryEntry(id);
    refresh();
  }, [refresh]);

  const clearAll = useCallback(() => {
    storage.clearAllHistory();
    refresh();
  }, [refresh]);

  const filteredEntries = storage.searchHistory(searchQuery, toolFilter);
  const stats = storage.getHistoryStats();

  return {
    entries: filteredEntries,
    allEntries: entries,
    stats,
    searchQuery,
    setSearchQuery,
    toolFilter,
    setToolFilter,
    addEntry,
    deleteEntry,
    clearAll,
    refresh,
  };
}

// ===== useCopyClipboard =====
export function useCopyClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
      return true;
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
      return true;
    }
  }, [timeout]);

  return { copy, copied };
}

// ===== useTheme =====
interface ThemeContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => storage.getTheme());

  useEffect(() => {
    storage.setTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

// ===== useToast =====
export type ToastType = 'success' | 'error' | 'info';
interface Toast { id: string; message: string; type: ToastType; }
interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

export const ToastContext = createContext<ToastContextValue>({
  toasts: [],
  showToast: () => {},
  removeToast: () => {},
});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

// ===== useWordCount =====
export function useWordCount(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const readingTime = Math.max(1, Math.ceil(words / 200));
  return { words, characters, readingTime };
}
