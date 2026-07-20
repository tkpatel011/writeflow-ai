import type { HistoryEntry, ToolType } from '../types';
import { STORAGE_KEYS } from '../constants';

// ===== Storage Utilities =====
export function getStorageItem<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage quota exceeded', e);
  }
}

export function removeStorageItem(key: string): void {
  localStorage.removeItem(key);
}

// ===== History Service =====
export function getHistory(): HistoryEntry[] {
  return getStorageItem<HistoryEntry[]>(STORAGE_KEYS.HISTORY, []);
}

export function addHistoryEntry(entry: Omit<HistoryEntry, 'id' | 'timestamp'>): HistoryEntry {
  const history = getHistory();
  const newEntry: HistoryEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  history.unshift(newEntry);
  // Keep max 100 entries
  const trimmed = history.slice(0, 100);
  setStorageItem(STORAGE_KEYS.HISTORY, trimmed);
  return newEntry;
}

export function deleteHistoryEntry(id: string): void {
  const history = getHistory().filter(e => e.id !== id);
  setStorageItem(STORAGE_KEYS.HISTORY, history);
}

export function clearAllHistory(): void {
  removeStorageItem(STORAGE_KEYS.HISTORY);
}

export function searchHistory(query: string, toolFilter?: ToolType): HistoryEntry[] {
  let history = getHistory();
  if (toolFilter) {
    history = history.filter(e => e.tool === toolFilter);
  }
  if (query.trim()) {
    const q = query.toLowerCase();
    history = history.filter(e =>
      e.label.toLowerCase().includes(q) ||
      e.inputSummary.toLowerCase().includes(q) ||
      e.output.toLowerCase().includes(q)
    );
  }
  return history;
}

export function getHistoryStats() {
  const history = getHistory();
  return {
    total: history.length,
    emails: history.filter(e => e.tool === 'email').length,
    grammar: history.filter(e => e.tool === 'grammar').length,
    blogs: history.filter(e => e.tool === 'blog').length,
  };
}

export function exportHistory(): string {
  return JSON.stringify(getHistory(), null, 2);
}

export function importHistory(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) return false;
    const existing = getHistory();
    const merged = [...data, ...existing];
    const unique = merged.filter((entry, index, self) =>
      index === self.findIndex(e => e.id === entry.id)
    );
    setStorageItem(STORAGE_KEYS.HISTORY, unique.slice(0, 200));
    return true;
  } catch {
    return false;
  }
}

export function getStorageSize(): { used: number; max: number; percentage: number } {
  let totalSize = 0;
  for (const key in localStorage) {
    if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
      totalSize += localStorage.getItem(key)?.length || 0;
    }
  }
  const usedMB = (totalSize * 2) / (1024 * 1024); // UTF-16 = 2 bytes per char
  const maxMB = 5;
  return {
    used: Math.round(usedMB * 100) / 100,
    max: maxMB,
    percentage: Math.round((usedMB / maxMB) * 100),
  };
}

// ===== Download Service =====
export function downloadAsFile(content: string, filename: string, type: string = 'text/plain') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ===== Theme Service =====
export function getTheme(): 'light' | 'dark' {
  return getStorageItem<'light' | 'dark'>(STORAGE_KEYS.THEME, 'light');
}

export function setTheme(theme: 'light' | 'dark') {
  setStorageItem(STORAGE_KEYS.THEME, theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
}
