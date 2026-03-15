import { generateMarkdownHtml } from '../html-template';

describe('html-template', () => {
  describe('generateMarkdownHtml', () => {
    it('generates valid HTML structure', () => {
      const html = generateMarkdownHtml({
        content: '# Hello',
        theme: 'dark',
      });

      expect(html).toContain('<!DOCTYPE html>');
      expect(html).toContain('<html>');
      expect(html).toContain('</html>');
      expect(html).toContain('<body>');
      expect(html).toContain('</body>');
    });

    it('includes dark theme colors', () => {
      const html = generateMarkdownHtml({
        content: '# Hello',
        theme: 'dark',
      });

      expect(html).toContain('#0D1117'); // bg-primary dark
      expect(html).toContain('#E6EDF3'); // text-primary dark
    });

    it('includes light theme colors', () => {
      const html = generateMarkdownHtml({
        content: '# Hello',
        theme: 'light',
      });

      expect(html).toContain('#FFFFFF'); // bg-primary light
      expect(html).toContain('#1F2328'); // text-primary light
    });

    it('escapes backticks in content', () => {
      const html = generateMarkdownHtml({
        content: '```js\ncode\n```',
        theme: 'dark',
      });

      expect(html).toContain('\\`\\`\\`js');
    });

    it('escapes dollar signs in content', () => {
      const html = generateMarkdownHtml({
        content: '$100 or $200',
        theme: 'dark',
      });

      expect(html).toContain('\\$100 or \\$200');
    });

    it('includes marked.js script', () => {
      const html = generateMarkdownHtml({
        content: '# Hello',
        theme: 'dark',
      });

      expect(html).toContain('marked.min.js');
    });

    it('includes frontmatter parsing logic', () => {
      const html = generateMarkdownHtml({
        content: '---\ntitle: Test\n---\n# Content',
        theme: 'dark',
      });

      expect(html).toContain('frontmatter');
      expect(html).toContain('---');
    });

    it('includes image tap handler', () => {
      const html = generateMarkdownHtml({
        content: '![alt](image.png)',
        theme: 'dark',
      });

      expect(html).toContain('image-tap');
      expect(html).toContain('ReactNativeWebView.postMessage');
    });

    it('includes responsive viewport', () => {
      const html = generateMarkdownHtml({
        content: '# Hello',
        theme: 'dark',
      });

      expect(html).toContain('viewport');
      expect(html).toContain('width=device-width');
    });

    it('includes code styling', () => {
      const html = generateMarkdownHtml({
        content: '`code`',
        theme: 'dark',
      });

      expect(html).toContain('pre');
      expect(html).toContain('code');
      expect(html).toContain('monospace');
    });

    it('includes table styling', () => {
      const html = generateMarkdownHtml({
        content: '| a | b |',
        theme: 'dark',
      });

      expect(html).toContain('table');
      expect(html).toContain('border-collapse');
    });
  });
});
