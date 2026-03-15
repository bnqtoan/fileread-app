import { colors } from '../theme/colors';

interface TemplateOptions {
  content: string;
  theme: 'dark' | 'light';
}

export function generateMarkdownHtml({ content, theme }: TemplateOptions): string {
  const themeColors = colors[theme];

  // Escape content for injection
  const escapedContent = content
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$/g, '\\$');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=3.0, user-scalable=yes">
  <style>
    :root {
      --bg-primary: ${themeColors.bgPrimary};
      --bg-secondary: ${themeColors.bgSecondary};
      --bg-tertiary: ${themeColors.bgTertiary};
      --text-primary: ${themeColors.textPrimary};
      --text-secondary: ${themeColors.textSecondary};
      --text-muted: ${themeColors.textMuted};
      --accent-primary: ${themeColors.accentPrimary};
      --syntax-string: ${themeColors.syntaxString};
      --syntax-number: ${themeColors.syntaxNumber};
      --syntax-key: ${themeColors.syntaxKey};
    }

    * {
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 15px;
      line-height: 1.6;
      color: var(--text-primary);
      background: var(--bg-primary);
      padding: 16px;
      margin: 0;
      -webkit-text-size-adjust: 100%;
    }

    /* Headings */
    h1, h2, h3, h4, h5, h6 {
      color: var(--text-primary);
      margin-top: 24px;
      margin-bottom: 16px;
      font-weight: 600;
      line-height: 1.25;
    }

    h1 { font-size: 2em; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: 0.3em; }
    h2 { font-size: 1.5em; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: 0.3em; }
    h3 { font-size: 1.25em; }
    h4 { font-size: 1em; }

    /* Paragraphs */
    p {
      margin-top: 0;
      margin-bottom: 16px;
    }

    /* Links */
    a {
      color: var(--accent-primary);
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    /* Lists */
    ul, ol {
      padding-left: 2em;
      margin-top: 0;
      margin-bottom: 16px;
    }

    li {
      margin-bottom: 4px;
    }

    /* Code */
    code {
      font-family: 'SF Mono', Menlo, Monaco, monospace;
      font-size: 0.9em;
      background: var(--bg-secondary);
      padding: 0.2em 0.4em;
      border-radius: 4px;
    }

    pre {
      background: var(--bg-secondary);
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 16px 0;
    }

    pre code {
      background: none;
      padding: 0;
      font-size: 13px;
      line-height: 1.5;
    }

    /* Blockquotes */
    blockquote {
      margin: 0 0 16px 0;
      padding: 0 16px;
      border-left: 4px solid var(--accent-primary);
      color: var(--text-secondary);
    }

    /* Tables */
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 16px 0;
      overflow-x: auto;
      display: block;
    }

    th, td {
      border: 1px solid var(--bg-tertiary);
      padding: 8px 12px;
      text-align: left;
    }

    th {
      background: var(--bg-secondary);
      font-weight: 600;
    }

    tr:nth-child(even) {
      background: var(--bg-secondary);
    }

    /* Images */
    img {
      max-width: 100%;
      height: auto;
      border-radius: 8px;
      cursor: pointer;
    }

    /* Horizontal rule */
    hr {
      border: none;
      border-top: 1px solid var(--bg-tertiary);
      margin: 24px 0;
    }

    /* Task lists */
    .task-list-item {
      list-style: none;
      margin-left: -1.5em;
    }

    .task-list-item input {
      margin-right: 0.5em;
    }

    /* Frontmatter */
    .frontmatter {
      background: var(--bg-secondary);
      border-radius: 8px;
      padding: 12px 16px;
      margin-bottom: 24px;
      font-size: 13px;
    }

    .frontmatter-key {
      color: var(--syntax-key);
      font-weight: 500;
    }

    .frontmatter-value {
      color: var(--text-secondary);
    }

    /* Mermaid */
    .mermaid {
      background: var(--bg-secondary);
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      margin: 16px 0;
    }

    /* KaTeX */
    .katex-display {
      overflow-x: auto;
      padding: 8px 0;
    }

    /* Syntax highlighting (basic) */
    .hljs-keyword { color: var(--syntax-key); }
    .hljs-string { color: var(--syntax-string); }
    .hljs-number { color: var(--syntax-number); }
    .hljs-comment { color: var(--text-muted); font-style: italic; }
  </style>
</head>
<body>
  <div id="content"></div>

  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
  <script>
    const content = \`${escapedContent}\`;

    // Parse frontmatter
    let markdown = content;
    let frontmatter = null;

    if (content.startsWith('---')) {
      const endIndex = content.indexOf('---', 3);
      if (endIndex !== -1) {
        const fm = content.substring(3, endIndex).trim();
        frontmatter = {};
        fm.split('\\n').forEach(line => {
          const colonIndex = line.indexOf(':');
          if (colonIndex > 0) {
            const key = line.substring(0, colonIndex).trim();
            const value = line.substring(colonIndex + 1).trim();
            frontmatter[key] = value;
          }
        });
        markdown = content.substring(endIndex + 3).trim();
      }
    }

    // Render frontmatter
    let html = '';
    if (frontmatter && Object.keys(frontmatter).length > 0) {
      html += '<div class="frontmatter">';
      for (const [key, value] of Object.entries(frontmatter)) {
        html += '<div><span class="frontmatter-key">' + key + ':</span> <span class="frontmatter-value">' + value + '</span></div>';
      }
      html += '</div>';
    }

    // Render markdown
    html += marked.parse(markdown);

    document.getElementById('content').innerHTML = html;

    // Image tap handler
    document.querySelectorAll('img').forEach(img => {
      img.addEventListener('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'image-tap',
          src: img.src
        }));
      });
    });
  </script>
</body>
</html>
`;
}
