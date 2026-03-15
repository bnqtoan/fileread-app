export type FileFormat = 'json' | 'yaml' | 'markdown' | 'csv' | 'pdf' | 'txt' | 'unknown';

export interface FileHistoryItem {
  id: string;
  path: string;
  name: string;
  format: FileFormat;
  size: number;
  openedAt: number;
  uri?: string;
}

export interface FileHistoryState {
  items: FileHistoryItem[];
}
