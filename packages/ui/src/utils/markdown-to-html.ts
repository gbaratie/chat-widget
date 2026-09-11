/**
 * Minimal Markdown → HTML converter.
 * Ported verbatim from bivwak-components/embed/chat-widget-embed.js (mdToHtml + helpers).
 * Covers: h1–h6, paragraphs, strong/em/code inline, fenced code blocks,
 * blockquotes (nested), ordered + unordered lists, tables, horizontal rules,
 * links, images, pass-through HTML blocks.
 */

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c: string) => {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' } as Record<string, string>)[c];
  });
}

function safeUrl(url: string): string {
  const s = (url == null ? '' : String(url)).replace(/[\x00-\x1F\x7F]/g, '').trim();
  if (!s) return '';
  const m = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(s);
  if (!m) return s;
  const scheme = m[1].toLowerCase();
  return (scheme === 'http' || scheme === 'https' || scheme === 'mailto' || scheme === 'tel') ? s : '';
}

/** Escapes stray & and < without touching real HTML tags or existing entities. */
function mdEscapeStray(s: string): string {
  return s
    .replace(/&(?!#?\w+;)/g, '&amp;')
    .replace(/<(?!\/?[a-zA-Z])/g, '&lt;');
}

function mdInline(s: string): string {
  const codes: string[] = [];
  s = s.replace(/`([^`]+)`/g, (_: string, code: string) => {
    codes.push(escapeHtml(code));
    return '\uE000' + (codes.length - 1) + '\uE000';
  });
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_: string, alt: string, url: string, title: string) =>
    '<img src="' + escapeHtml(safeUrl(url)) + '" alt="' + escapeHtml(alt) + '"' + (title ? ' title="' + escapeHtml(title) + '"' : '') + '>',
  );
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_: string, label: string, url: string, title: string) =>
    '<a href="' + escapeHtml(safeUrl(url)) + '"' + (title ? ' title="' + escapeHtml(title) + '"' : '') + ' target="_blank" rel="noopener">' + label + '</a>',
  );
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/\b_([^_]+)_\b/g, '<em>$1</em>');
  s = s.replace(/\uE000(\d+)\uE000/g, (_: string, idx: string) => '<code>' + codes[+idx] + '</code>');
  return s;
}

function mdCells(row: string): string[] {
  return row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
}

export function mdToHtml(src: string): string {
  if (!src) return '';
  const lines = String(src).replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  const n = lines.length;
  const isBlank = (l: string) => /^\s*$/.test(l);
  const startsBlock = (l: string) =>
    /^\s*$/.test(l) ||
    /^#{1,6}\s/.test(l) || /^>\s?/.test(l) || /^```/.test(l.trim()) ||
    /^\d+\.\s/.test(l) || /^[-*+]\s/.test(l) ||
    /^(-{3,}|\*{3,}|_{3,})\s*$/.test(l.trim()) ||
    /^\s*<\/?[a-zA-Z][^>]*>/.test(l);

  while (i < n) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }

    // Pass-through HTML block (e.g. <ul>…</ul> sent directly by the bot)
    if (/^\s*<\/?[a-zA-Z][^>]*>/.test(line)) {
      const htmlBuf: string[] = [];
      while (i < n && !isBlank(lines[i])) { htmlBuf.push(lines[i]); i++; }
      out.push(htmlBuf.join('\n'));
      continue;
    }

    // Headings
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      out.push('<h' + h[1].length + '>' + mdInline(mdEscapeStray(h[2].trim())) + '</h' + h[1].length + '>');
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      out.push('<hr>');
      i++;
      continue;
    }

    // Fenced code block
    if (/^```/.test(line.trim())) {
      i++;
      const codeBuf: string[] = [];
      while (i < n && !/^```/.test(lines[i].trim())) { codeBuf.push(lines[i]); i++; }
      i++;
      out.push('<pre><code>' + escapeHtml(codeBuf.join('\n')) + '</code></pre>');
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const qBuf: string[] = [];
      while (i < n && /^>\s?/.test(lines[i])) { qBuf.push(lines[i].replace(/^>\s?/, '')); i++; }
      out.push('<blockquote>' + mdToHtml(qBuf.join('\n')) + '</blockquote>');
      continue;
    }

    // Table (GFM-style: header row + separator row)
    if (/^\|.*\|\s*$/.test(line) && i + 1 < n && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(lines[i + 1])) {
      const head = mdCells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < n && /^\|.*\|\s*$/.test(lines[i])) { rows.push(mdCells(lines[i])); i++; }
      out.push(
        '<table><thead><tr>' +
          head.map(c => '<th>' + mdInline(mdEscapeStray(c)) + '</th>').join('') +
        '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map(c => '<td>' + mdInline(mdEscapeStray(c)) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table>',
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const oItems: string[] = [];
      while (i < n && /^\d+\.\s+/.test(lines[i])) { oItems.push(lines[i].replace(/^\d+\.\s+/, '')); i++; }
      out.push('<ol>' + oItems.map(it => '<li>' + mdInline(mdEscapeStray(it)) + '</li>').join('') + '</ol>');
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(line)) {
      const uItems: string[] = [];
      while (i < n && /^[-*+]\s+/.test(lines[i])) { uItems.push(lines[i].replace(/^[-*+]\s+/, '')); i++; }
      out.push('<ul>' + uItems.map(it => '<li>' + mdInline(mdEscapeStray(it)) + '</li>').join('') + '</ul>');
      continue;
    }

    // Paragraph (collect lines until a block-level element starts)
    const pBuf: string[] = [];
    while (i < n && !startsBlock(lines[i])) { pBuf.push(lines[i]); i++; }
    out.push('<p>' + mdInline(mdEscapeStray(pBuf.join(' '))) + '</p>');
  }

  return out.join('\n');
}
