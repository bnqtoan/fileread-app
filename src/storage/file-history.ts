import { storage, STORAGE_KEYS } from './mmkv';
import { FileHistoryItem, FileFormat } from '../types/file-history';

const MAX_HISTORY_ITEMS = 100;

export function getFileHistory(): FileHistoryItem[] {
  const raw = storage.getString(STORAGE_KEYS.FILE_HISTORY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as FileHistoryItem[];
  } catch {
    return [];
  }
}

export function addToHistory(item: Omit<FileHistoryItem, 'id' | 'openedAt'>): FileHistoryItem {
  const history = getFileHistory();

  const existingIndex = history.findIndex(h => h.path === item.path);
  if (existingIndex !== -1) {
    history.splice(existingIndex, 1);
  }

  const newItem: FileHistoryItem = {
    ...item,
    id: generateId(),
    openedAt: Date.now(),
  };

  const updated = [newItem, ...history].slice(0, MAX_HISTORY_ITEMS);
  storage.set(STORAGE_KEYS.FILE_HISTORY, JSON.stringify(updated));

  return newItem;
}

export function removeFromHistory(id: string): void {
  const history = getFileHistory();
  const updated = history.filter(item => item.id !== id);
  storage.set(STORAGE_KEYS.FILE_HISTORY, JSON.stringify(updated));
}

export function clearHistory(): void {
  storage.remove(STORAGE_KEYS.FILE_HISTORY);
}

export function searchHistory(query: string): FileHistoryItem[] {
  const history = getFileHistory();
  const lowerQuery = query.toLowerCase();
  return history.filter(item =>
    item.name.toLowerCase().includes(lowerQuery) ||
    item.path.toLowerCase().includes(lowerQuery)
  );
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function detectFormat(filename: string): FileFormat {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'json':
      return 'json';
    case 'yaml':
    case 'yml':
      return 'yaml';
    case 'md':
    case 'markdown':
      return 'markdown';
    case 'csv':
      return 'csv';
    case 'pdf':
      return 'pdf';
    case 'txt':
    case 'log':
    case 'env':
      return 'txt';
    default:
      return 'unknown';
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;

  return new Date(timestamp).toLocaleDateString();
}
