import { Schema, QueryResult } from './types';

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

// Schema storage
const SCHEMAS_KEY = 'sqlgenie_schemas';
const HISTORY_KEY = 'sqlgenie_history';
const API_KEY_STORAGE = 'sqlgenie_api_key';
const DAILY_COUNT_KEY = 'sqlgenie_daily_count';

export function getSchemas(): Schema[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(SCHEMAS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveSchema(schema: Schema): void {
  const schemas = getSchemas();
  const idx = schemas.findIndex((s) => s.id === schema.id);
  if (idx >= 0) {
    schemas[idx] = schema;
  } else {
    schemas.unshift(schema);
  }
  localStorage.setItem(SCHEMAS_KEY, JSON.stringify(schemas));
}

export function deleteSchema(id: string): void {
  const schemas = getSchemas().filter((s) => s.id !== id);
  localStorage.setItem(SCHEMAS_KEY, JSON.stringify(schemas));
}

// History storage
export function getHistory(): QueryResult[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
}

export function addToHistory(result: QueryResult): void {
  const history = getHistory();
  history.unshift(result);
  // Keep max 200 items
  if (history.length > 200) history.pop();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function deleteHistoryItem(id: string): void {
  const history = getHistory().filter((h) => h.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

// API key storage
export function getApiKey(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(API_KEY_STORAGE) || '';
}

export function setApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE, key);
}

// Daily usage tracking
interface DailyCount {
  date: string;
  count: number;
}

export function getDailyCount(): number {
  if (typeof window === 'undefined') return 0;
  const data = localStorage.getItem(DAILY_COUNT_KEY);
  if (!data) return 0;
  const parsed: DailyCount = JSON.parse(data);
  const today = new Date().toISOString().split('T')[0];
  if (parsed.date !== today) return 0;
  return parsed.count;
}

export function incrementDailyCount(): void {
  const today = new Date().toISOString().split('T')[0];
  const data = localStorage.getItem(DAILY_COUNT_KEY);
  let count = 1;
  if (data) {
    const parsed: DailyCount = JSON.parse(data);
    if (parsed.date === today) {
      count = parsed.count + 1;
    }
  }
  localStorage.setItem(DAILY_COUNT_KEY, JSON.stringify({ date: today, count }));
}

export const FREE_DAILY_LIMIT = 10;

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function downloadFile(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/sql' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
