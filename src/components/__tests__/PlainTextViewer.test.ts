/**
 * Tests for PlainTextViewer parsing logic (plain-text-parser utility).
 * Importing the real module ensures tests break when implementation changes.
 */
import { parseLines } from '../plain-text-parser';

describe('PlainTextViewer parsing', () => {
  describe('line parsing', () => {
    it('splits content into lines', () => {
      const content = 'line1\nline2\nline3';
      const lines = parseLines(content, false);

      expect(lines).toHaveLength(3);
      expect(lines[0].content).toBe('line1');
      expect(lines[1].content).toBe('line2');
      expect(lines[2].content).toBe('line3');
    });

    it('assigns correct line numbers starting from 1', () => {
      const content = 'a\nb\nc';
      const lines = parseLines(content, false);

      expect(lines[0].number).toBe(1);
      expect(lines[1].number).toBe(2);
      expect(lines[2].number).toBe(3);
    });

    it('returns single line with empty content when input is empty string', () => {
      const lines = parseLines('', false);
      expect(lines).toHaveLength(1);
      expect(lines[0].content).toBe('');
      expect(lines[0].number).toBe(1);
    });

    it('returns single line for content without newlines', () => {
      const lines = parseLines('single line', false);
      expect(lines).toHaveLength(1);
      expect(lines[0].content).toBe('single line');
    });
  });

  describe('ENV highlighting', () => {
    it('parses KEY=value pairs when highlightEnv is true', () => {
      const content = 'API_KEY=abc123';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBe('API_KEY');
      expect(lines[0].envValue).toBe('abc123');
    });

    it('sets envValue to empty string when value is absent after equals sign', () => {
      const content = 'EMPTY=';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBe('EMPTY');
      expect(lines[0].envValue).toBe('');
    });

    it('preserves full value including embedded equals signs', () => {
      const content = 'URL=https://api.com?key=value';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBe('URL');
      expect(lines[0].envValue).toBe('https://api.com?key=value');
    });

    it('does not set envKey or envValue for comment lines starting with #', () => {
      const content = '# This is a comment';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBeUndefined();
      expect(lines[0].envValue).toBeUndefined();
    });

    it('does not parse KEY=value pairs when highlightEnv is false', () => {
      const content = 'API_KEY=abc123';
      const lines = parseLines(content, false);

      expect(lines[0].envKey).toBeUndefined();
      expect(lines[0].envValue).toBeUndefined();
    });

    it('correctly parses each KEY=value line and skips comments in mixed content', () => {
      const content = 'KEY1=value1\nKEY2=value2\n# comment\nKEY3=value3';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBe('KEY1');
      expect(lines[0].envValue).toBe('value1');
      expect(lines[1].envKey).toBe('KEY2');
      expect(lines[1].envValue).toBe('value2');
      expect(lines[2].envKey).toBeUndefined();
      expect(lines[3].envKey).toBe('KEY3');
    });

    it('preserves surrounding quotes in value', () => {
      const content = 'MESSAGE="Hello World"';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBe('MESSAGE');
      expect(lines[0].envValue).toBe('"Hello World"');
    });
  });

  describe('edge cases', () => {
    it('preserves very long line content without truncation', () => {
      const longLine = 'a'.repeat(10000);
      const lines = parseLines(longLine, false);

      expect(lines).toHaveLength(1);
      expect(lines[0].content.length).toBe(10000);
    });

    it('preserves whitespace-only lines as-is', () => {
      const content = 'line1\n   \nline3';
      const lines = parseLines(content, false);

      expect(lines[1].content).toBe('   ');
    });

    it('does not set envKey on plain text lines in mixed content', () => {
      const content = 'plain text\nKEY=value\n# comment\nmore text';
      const lines = parseLines(content, true);

      expect(lines[0].envKey).toBeUndefined();
      expect(lines[1].envKey).toBe('KEY');
      expect(lines[2].envKey).toBeUndefined();
      expect(lines[3].envKey).toBeUndefined();
    });
  });
});
