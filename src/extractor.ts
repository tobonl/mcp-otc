import { parse, HTMLElement } from 'node-html-parser';

const DEFAULT_MAX_LENGTH = 8000;

/**
 * Convert an HTML element's children to markdown text recursively.
 */
function nodeToMarkdown(node: HTMLElement, baseUrl: string): string {
  if (node.nodeType === 3) {
    // Text node
    return (node as unknown as { text: string }).text;
  }

  const tag = node.tagName?.toLowerCase() ?? '';

  // Skip noise tags entirely
  if (['script', 'style', 'noscript', 'svg'].includes(tag)) return '';

  const children = () =>
    node.childNodes
      .map((c) => nodeToMarkdown(c as HTMLElement, baseUrl))
      .join('')
      .trim();

  switch (tag) {
    case 'h1': return `\n# ${children()}\n\n`;
    case 'h2': return `\n## ${children()}\n\n`;
    case 'h3': return `\n### ${children()}\n\n`;
    case 'h4': return `\n#### ${children()}\n\n`;
    case 'h5': return `\n##### ${children()}\n\n`;
    case 'h6': return `\n###### ${children()}\n\n`;
    case 'p': return `\n${children()}\n`;
    case 'br': return '\n';
    case 'hr': return '\n---\n';
    case 'strong':
    case 'b': {
      const t = children();
      return t ? `**${t}**` : '';
    }
    case 'em':
    case 'i': {
      const t = children();
      return t ? `*${t}*` : '';
    }
    case 'code': {
      const t = children();
      return t ? `\`${t}\`` : '';
    }
    case 'pre': {
      // Find inner code tag if present
      const codeEl = node.querySelector('code');
      const content = codeEl ? codeEl.text : node.text;
      const lang = codeEl?.getAttribute('class')?.match(/language-(\w+)/)?.[1] ?? '';
      return `\n\`\`\`${lang}\n${content.trim()}\n\`\`\`\n`;
    }
    case 'a': {
      const text = children();
      let href = node.getAttribute('href') ?? '';
      if (href && !href.startsWith('http') && !href.startsWith('#')) {
        href = resolveUrl(baseUrl, href);
      }
      if (!text) return '';
      if (!href || href.startsWith('#')) return text;
      return `[${text}](${href})`;
    }
    case 'ul': {
      const items = node.querySelectorAll(':scope > li');
      return '\n' + items.map((li) => `- ${nodeToMarkdown(li as HTMLElement, baseUrl).trim()}`).join('\n') + '\n';
    }
    case 'ol': {
      const items = node.querySelectorAll(':scope > li');
      return '\n' + items.map((li, i) => `${i + 1}. ${nodeToMarkdown(li as HTMLElement, baseUrl).trim()}`).join('\n') + '\n';
    }
    case 'li': return children();
    case 'table': return tableToMarkdown(node, baseUrl);
    case 'thead':
    case 'tbody':
    case 'tfoot':
    case 'tr':
    case 'td':
    case 'th':
      return children();
    case 'blockquote':
      return children().split('\n').map((l) => `> ${l}`).join('\n') + '\n';
    case 'div':
    case 'section':
    case 'article':
    case 'main':
    case 'aside':
    case 'span':
    case 'dt':
    case 'dd':
    case 'dl':
    case 'figure':
    case 'figcaption':
      return children();
    default:
      return children();
  }
}

function tableToMarkdown(table: HTMLElement, baseUrl: string): string {
  const rows = table.querySelectorAll('tr');
  if (rows.length === 0) return '';

  const lines: string[] = [];
  rows.forEach((row, i) => {
    const cells = row.querySelectorAll('th, td');
    const cols = cells.map((c) => nodeToMarkdown(c as HTMLElement, baseUrl).trim().replace(/\n/g, ' '));
    lines.push('| ' + cols.join(' | ') + ' |');
    if (i === 0) {
      lines.push('| ' + cols.map(() => '---').join(' | ') + ' |');
    }
  });
  return '\n' + lines.join('\n') + '\n';
}

function resolveUrl(base: string, relative: string): string {
  try {
    return new URL(relative, base).href;
  } catch {
    return relative;
  }
}

/**
 * Extract clean markdown text from OTC Sphinx-generated HTML.
 */
export function extractContent(html: string, baseUrl: string, maxLength = DEFAULT_MAX_LENGTH): string {
  const root = parse(html);

  // Remove noise elements
  for (const sel of [
    'nav', 'header', 'footer', 'script', 'style', 'noscript',
    '.sphinxsidebar', '.sidebar', '#sidebar',
    '.headerlink', '.edit-this-page', '.feedback-section',
    '#search-documentation', '.bd-search',
  ]) {
    root.querySelectorAll(sel).forEach((el) => el.remove());
  }

  // Try selectors in priority order for Sphinx Book Theme / standard Sphinx
  const contentSelectors = [
    'article.bd-article',
    'div[itemprop="articleBody"]',
    'div.document',
    'div.body',
    'main',
    'body',
  ];

  let contentEl: HTMLElement | null = null;
  for (const sel of contentSelectors) {
    contentEl = root.querySelector(sel);
    if (contentEl) break;
  }

  if (!contentEl) contentEl = root;

  const markdown = nodeToMarkdown(contentEl, baseUrl);

  // Normalise whitespace
  const cleaned = markdown
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, '  ')
    .replace(/[ \t]+\n/g, '\n')        // trailing spaces
    .replace(/\n{3,}/g, '\n\n')        // max 2 blank lines
    .trim();

  if (cleaned.length <= maxLength) return cleaned;

  const truncated = cleaned.slice(0, maxLength);
  // Avoid cutting mid-word
  const lastNewline = truncated.lastIndexOf('\n');
  const cutPoint = lastNewline > maxLength * 0.8 ? lastNewline : maxLength;
  return cleaned.slice(0, cutPoint) + `\n\n[Content truncated at ${cutPoint} chars. Use the \`max_length\` parameter or request a specific \`section\` for more detail.]`;
}
