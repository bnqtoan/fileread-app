import {
  getFileHistory,
  addToHistory,
  removeFromHistory,
  clearHistory,
  searchHistory,
  detectFormat,
  formatFileSize,
  formatRelativeTime,
} from '../file-history';

// Mock MMKV
jest.mock('../mmkv', () => {
  let store: Record<string, string> = {};
  return {
    storage: {
      getString: (key: string) => store[key],
      set: (key: string, value: string) => { store[key] = value; },
      remove: (key: string) => { delete store[key]; },
    },
    STORAGE_KEYS: {
      FILE_HISTORY: 'file-history',
      THEME: 'theme',
    },
  };
});

describe('file-history', () => {
  beforeEach(() => {
    clearHistory();
  });

  describe('getFileHistory', () => {
    it('returns empty array when no history', () => {
      expect(getFileHistory()).toEqual([]);
    });
  });

  describe('addToHistory', () => {
    it('adds item to history', () => {
      const item = addToHistory({
        path: '/test/config.json',
        name: 'config.json',
        format: 'json',
        size: 1024,
      });

      expect(item.id).toBeDefined();
      expect(item.openedAt).toBeDefined();
      expect(item.name).toBe('config.json');

      const history = getFileHistory();
      expect(history).toHaveLength(1);
      expect(history[0].path).toBe('/test/config.json');
    });

    it('moves existing item to top', () => {
      addToHistory({ path: '/a.json', name: 'a.json', format: 'json', size: 100 });
      addToHistory({ path: '/b.json', name: 'b.json', format: 'json', size: 100 });
      addToHistory({ path: '/a.json', name: 'a.json', format: 'json', size: 100 });

      const history = getFileHistory();
      expect(history).toHaveLength(2);
      expect(history[0].path).toBe('/a.json');
      expect(history[1].path).toBe('/b.json');
    });
  });

  describe('searchHistory', () => {
    it('filters by filename', () => {
      addToHistory({ path: '/config.json', name: 'config.json', format: 'json', size: 100 });
      addToHistory({ path: '/readme.md', name: 'readme.md', format: 'markdown', size: 200 });

      const results = searchHistory('config');
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('config.json');
    });

    it('is case insensitive', () => {
      addToHistory({ path: '/CONFIG.json', name: 'CONFIG.json', format: 'json', size: 100 });

      const results = searchHistory('config');
      expect(results).toHaveLength(1);
    });
  });

  describe('removeFromHistory', () => {
    it('removes item by id', () => {
      const item = addToHistory({ path: '/remove-me.json', name: 'remove-me.json', format: 'json', size: 100 });
      addToHistory({ path: '/keep-me.json', name: 'keep-me.json', format: 'json', size: 100 });

      removeFromHistory(item.id);

      const history = getFileHistory();
      expect(history).toHaveLength(1);
      expect(history[0].path).toBe('/keep-me.json');
    });

    it('does nothing when id does not exist', () => {
      addToHistory({ path: '/file.json', name: 'file.json', format: 'json', size: 100 });

      removeFromHistory('nonexistent-id');

      expect(getFileHistory()).toHaveLength(1);
    });
  });

  describe('clearHistory', () => {
    it('removes all items', () => {
      addToHistory({ path: '/a.json', name: 'a.json', format: 'json', size: 100 });
      addToHistory({ path: '/b.json', name: 'b.json', format: 'json', size: 100 });

      clearHistory();
      expect(getFileHistory()).toEqual([]);
    });
  });

  describe('detectFormat', () => {
    it('detects JSON', () => {
      expect(detectFormat('config.json')).toBe('json');
    });

    it('detects YAML', () => {
      expect(detectFormat('config.yaml')).toBe('yaml');
      expect(detectFormat('config.yml')).toBe('yaml');
    });

    it('detects Markdown', () => {
      expect(detectFormat('readme.md')).toBe('markdown');
    });

    it('detects CSV', () => {
      expect(detectFormat('data.csv')).toBe('csv');
    });

    it('detects PDF', () => {
      expect(detectFormat('document.pdf')).toBe('pdf');
    });

    it('detects text variants (.txt, .log, .env)', () => {
      expect(detectFormat('notes.txt')).toBe('txt');
      expect(detectFormat('app.log')).toBe('txt');
      expect(detectFormat('.env')).toBe('txt');
    });

    it('returns unknown for unrecognized extension', () => {
      expect(detectFormat('file.xyz')).toBe('unknown');
    });

    it('returns unknown for filename with no extension', () => {
      expect(detectFormat('noextension')).toBe('unknown');
    });
  });

  describe('formatFileSize', () => {
    it('formats bytes', () => {
      expect(formatFileSize(500)).toBe('500 B');
    });

    it('formats KB', () => {
      expect(formatFileSize(2048)).toBe('2.0 KB');
    });

    it('formats MB', () => {
      expect(formatFileSize(1048576)).toBe('1.0 MB');
    });
  });

  describe('formatRelativeTime', () => {
    it('shows just now', () => {
      expect(formatRelativeTime(Date.now())).toBe('Just now');
    });

    it('shows minutes ago', () => {
      const fiveMinAgo = Date.now() - 5 * 60 * 1000;
      expect(formatRelativeTime(fiveMinAgo)).toBe('5 min ago');
    });

    it('shows hours ago', () => {
      const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000;
      expect(formatRelativeTime(twoHoursAgo)).toBe('2 hours ago');
    });
  });
});
