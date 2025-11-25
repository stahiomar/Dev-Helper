import { useState } from 'react';

export default function MarkdownPreviewer() {
    const [markdown, setMarkdown] = useState('# Hello, Markdown!\n\nStart typing your **markdown** here...\n\n## Features\n- Lists\n- **Bold** and *italic*\n- [Links](https://example.com)\n- `Code blocks`\n\n```javascript\nconst greeting = "Hello, World!";\nconsole.log(greeting);\n```');

    // Simple markdown to HTML converter
    const convertMarkdown = (text: string): string => {
        let html = text;

        // Code blocks (must be before inline code)
        html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
            return `<pre><code class="language-${lang || 'plaintext'}">${escapeHtml(code.trim())}</code></pre>`;
        });

        // Inline code
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

        // Headers
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

        // Bold
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

        // Italic
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

        // Links
        html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

        // Images
        html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width: 100%; border-radius: var(--radius-md);" />');

        // Unordered lists
        html = html.replace(/^\* (.+)$/gim, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

        // Ordered lists
        html = html.replace(/^\d+\. (.+)$/gim, '<li>$1</li>');

        // Blockquotes
        html = html.replace(/^> (.+)$/gim, '<blockquote>$1</blockquote>');

        // Horizontal rule
        html = html.replace(/^---$/gim, '<hr />');

        // Line breaks
        html = html.replace(/\n\n/g, '</p><p>');
        html = html.replace(/^(.+)$/gim, (match) => {
            if (match.startsWith('<h') || match.startsWith('<ul') || match.startsWith('<ol') ||
                match.startsWith('<pre') || match.startsWith('<blockquote') || match.startsWith('<hr')) {
                return match;
            }
            return match;
        });

        // Wrap in paragraphs
        html = '<p>' + html + '</p>';

        // Clean up empty paragraphs
        html = html.replace(/<p><\/p>/g, '');
        html = html.replace(/<p>(<h[1-6]>)/g, '$1');
        html = html.replace(/(<\/h[1-6]>)<\/p>/g, '$1');
        html = html.replace(/<p>(<pre>)/g, '$1');
        html = html.replace(/(<\/pre>)<\/p>/g, '$1');
        html = html.replace(/<p>(<ul>)/g, '$1');
        html = html.replace(/(<\/ul>)<\/p>/g, '$1');
        html = html.replace(/<p>(<blockquote>)/g, '$1');
        html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
        html = html.replace(/<p>(<hr \/>)<\/p>/g, '$1');

        return html;
    };

    const escapeHtml = (text: string): string => {
        const map: { [key: string]: string } = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, (m) => map[m]);
    };

    const sampleMarkdown = `# Markdown Cheatsheet

## Headers
# H1 Header
## H2 Header
### H3 Header

## Emphasis
*italic text* or _italic text_
**bold text** or __bold text__

## Lists
* Item 1
* Item 2
* Item 3

1. First item
2. Second item
3. Third item

## Links and Images
[Link text](https://example.com)
![Alt text](https://via.placeholder.com/150)

## Code
Inline \`code\` example

\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

## Blockquotes
> This is a blockquote
> It can span multiple lines

## Horizontal Rule
---

That's it!`;

    return (
        <div className="tool-container fade-in">
            <div className="tool-header">
                <h2 className="gradient-text">Markdown Previewer</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Write markdown and see the live preview
                </p>
            </div>

            <div className="tool-content">
                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <button
                        onClick={() => setMarkdown(sampleMarkdown)}
                        style={{
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-secondary)',
                            padding: 'var(--spacing-sm) var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: 'var(--font-size-sm)',
                            border: '1px solid var(--border-color)',
                        }}
                        className="hover-lift"
                    >
                        Load Sample Markdown
                    </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)' }}>
                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Markdown Input
                        </label>
                        <textarea
                            value={markdown}
                            onChange={(e) => setMarkdown(e.target.value)}
                            placeholder="Enter markdown here..."
                            style={{
                                width: '100%',
                                minHeight: '500px',
                                fontFamily: 'monospace',
                                fontSize: 'var(--font-size-sm)',
                                resize: 'vertical',
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ fontWeight: '500', color: 'var(--text-secondary)', display: 'block', marginBottom: 'var(--spacing-sm)' }}>
                            Live Preview
                        </label>
                        <div
                            style={{
                                background: 'var(--bg-secondary)',
                                padding: 'var(--spacing-lg)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                minHeight: '500px',
                                maxHeight: '500px',
                                overflow: 'auto',
                                fontSize: 'var(--font-size-base)',
                                lineHeight: '1.7',
                            }}
                            className="markdown-preview"
                            dangerouslySetInnerHTML={{ __html: convertMarkdown(markdown) }}
                        />
                    </div>
                </div>

                <style>{`
          .markdown-preview h1 {
            font-size: var(--font-size-3xl);
            font-weight: 700;
            margin: var(--spacing-lg) 0 var(--spacing-md) 0;
            color: var(--text-primary);
            border-bottom: 2px solid var(--border-color);
            padding-bottom: var(--spacing-sm);
          }
          .markdown-preview h2 {
            font-size: var(--font-size-2xl);
            font-weight: 600;
            margin: var(--spacing-lg) 0 var(--spacing-sm) 0;
            color: var(--text-primary);
          }
          .markdown-preview h3 {
            font-size: var(--font-size-xl);
            font-weight: 600;
            margin: var(--spacing-md) 0 var(--spacing-sm) 0;
            color: var(--text-primary);
          }
          .markdown-preview p {
            margin: var(--spacing-sm) 0;
            color: var(--text-secondary);
          }
          .markdown-preview code {
            background: var(--bg-tertiary);
            padding: 0.2em 0.4em;
            border-radius: var(--radius-sm);
            font-family: monospace;
            font-size: 0.9em;
            color: var(--accent-primary);
          }
          .markdown-preview pre {
            background: var(--bg-tertiary);
            padding: var(--spacing-md);
            border-radius: var(--radius-md);
            overflow-x: auto;
            margin: var(--spacing-md) 0;
            border: 1px solid var(--border-color);
          }
          .markdown-preview pre code {
            background: none;
            padding: 0;
            color: var(--text-primary);
          }
          .markdown-preview ul, .markdown-preview ol {
            margin: var(--spacing-sm) 0;
            padding-left: var(--spacing-xl);
            color: var(--text-secondary);
          }
          .markdown-preview li {
            margin: var(--spacing-xs) 0;
          }
          .markdown-preview a {
            color: var(--accent-primary);
            text-decoration: none;
            border-bottom: 1px solid var(--accent-primary);
            transition: all var(--transition-base);
          }
          .markdown-preview a:hover {
            color: var(--accent-secondary);
            border-bottom-color: var(--accent-secondary);
          }
          .markdown-preview blockquote {
            border-left: 4px solid var(--accent-primary);
            padding-left: var(--spacing-md);
            margin: var(--spacing-md) 0;
            color: var(--text-muted);
            font-style: italic;
          }
          .markdown-preview hr {
            border: none;
            border-top: 2px solid var(--border-color);
            margin: var(--spacing-lg) 0;
          }
          .markdown-preview img {
            margin: var(--spacing-md) 0;
          }
          .markdown-preview strong {
            font-weight: 600;
            color: var(--text-primary);
          }
          .markdown-preview em {
            font-style: italic;
          }
        `}</style>
            </div>
        </div>
    );
}
