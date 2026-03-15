import {
  detectFormat,
  detectFormatFromContent,
  detectFormatFromExtension,
} from '../format-detector';

describe('format-detector', () => {
  describe('detectFormatFromExtension', () => {
    it('detects JSON', () => {
      expect(detectFormatFromExtension('config.json')).toBe('json');
    });

    it('detects YAML variants', () => {
      expect(detectFormatFromExtension('config.yaml')).toBe('yaml');
      expect(detectFormatFromExtension('config.yml')).toBe('yaml');
    });

    it('detects Markdown', () => {
      expect(detectFormatFromExtension('README.md')).toBe('markdown');
      expect(detectFormatFromExtension('doc.markdown')).toBe('markdown');
    });

    it('detects CSV', () => {
      expect(detectFormatFromExtension('data.csv')).toBe('csv');
    });

    it('detects PDF', () => {
      expect(detectFormatFromExtension('document.pdf')).toBe('pdf');
    });

    it('detects text variants', () => {
      expect(detectFormatFromExtension('file.txt')).toBe('txt');
      expect(detectFormatFromExtension('app.log')).toBe('txt');
      expect(detectFormatFromExtension('.env')).toBe('txt');
    });

    it('returns unknown for unrecognized', () => {
      expect(detectFormatFromExtension('file.xyz')).toBe('unknown');
      expect(detectFormatFromExtension('noextension')).toBe('unknown');
    });
  });

  describe('detectFormatFromContent', () => {
    it('detects JSON object', () => {
      expect(detectFormatFromContent('{"key": "value"}')).toBe('json');
    });

    it('detects JSON array', () => {
      expect(detectFormatFromContent('[1, 2, 3]')).toBe('json');
    });

    it('detects JSON with whitespace', () => {
      expect(detectFormatFromContent('  \n{"key": "value"}\n  ')).toBe('json');
    });

    it('detects YAML with key-value', () => {
      expect(detectFormatFromContent('key: value\nother: data')).toBe('yaml');
    });

    it('detects YAML with document start', () => {
      expect(detectFormatFromContent('---\nkey: value')).toBe('yaml');
    });

    it('detects CSV', () => {
      const csv = 'name,age,city\nJohn,30,NYC\nJane,25,LA';
      expect(detectFormatFromContent(csv)).toBe('csv');
    });

    it('detects Markdown with heading', () => {
      expect(detectFormatFromContent('# Hello World')).toBe('markdown');
    });

    it('detects Markdown with code block', () => {
      expect(detectFormatFromContent('Some text\n```js\ncode\n```')).toBe('markdown');
    });

    it('falls back to txt', () => {
      expect(detectFormatFromContent('plain text content')).toBe('txt');
    });
  });

  describe('detectFormat', () => {
    it('prefers extension over content', () => {
      const jsonContent = '{"key": "value"}';
      expect(detectFormat('config.yaml', jsonContent)).toBe('yaml');
    });

    it('falls back to content when extension unknown', () => {
      const jsonContent = '{"key": "value"}';
      expect(detectFormat('noext', jsonContent)).toBe('json');
    });

    it('returns unknown when no hints', () => {
      expect(detectFormat('noext')).toBe('unknown');
    });
  });
});
