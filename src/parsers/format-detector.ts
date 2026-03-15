import { FileFormat } from '../types/file-history';

export function detectFormatFromContent(content: string): FileFormat {
  const trimmed = content.trim();

  // JSON detection
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      JSON.parse(trimmed);
      return 'json';
    } catch {
      // Not valid JSON, might be YAML
    }
  }

  // YAML detection (common patterns)
  if (
    trimmed.includes(': ') ||
    trimmed.startsWith('---') ||
    trimmed.match(/^[\w-]+:\s*$/m)
  ) {
    return 'yaml';
  }

  // CSV detection (comma-separated with consistent columns)
  const lines = trimmed.split('\n').slice(0, 5);
  if (lines.length >= 2) {
    const commaCount = (lines[0].match(/,/g) || []).length;
    if (commaCount > 0) {
      const consistent = lines.every(
        line => (line.match(/,/g) || []).length === commaCount
      );
      if (consistent) return 'csv';
    }
  }

  // Markdown detection
  if (
    trimmed.startsWith('#') ||
    trimmed.includes('\n## ') ||
    trimmed.includes('\n- ') ||
    trimmed.includes('```')
  ) {
    return 'markdown';
  }

  return 'txt';
}

export function detectFormatFromExtension(filename: string): FileFormat {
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

export function detectFormat(filename: string, content?: string): FileFormat {
  const extFormat = detectFormatFromExtension(filename);
  if (extFormat !== 'unknown') return extFormat;
  if (content) return detectFormatFromContent(content);
  return 'unknown';
}
