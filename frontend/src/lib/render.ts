function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderText(node: any): string {
  if (!node || typeof node !== 'object') return escapeHtml(node);
  if (node.type === 'link') {
    const url = String(node.url || '');
    if (!isSafeHref(url)) return (node.children || []).map(renderInline).join('');
    return `<a href="${escapeHtml(url)}" rel="noopener noreferrer">${(node.children || []).map(renderInline).join('')}</a>`;
  }
  let content = escapeHtml(node.text ?? '');
  if (node.bold) content = `<strong>${content}</strong>`;
  if (node.italic) content = `<em>${content}</em>`;
  if (node.underline) content = `<u>${content}</u>`;
  if (node.strikethrough) content = `<s>${content}</s>`;
  if (node.code) content = `<code>${content}</code>`;
  return content;
}

function renderInline(node: any): string {
  if (!node || typeof node !== 'object') return escapeHtml(node);
  if (node.type === 'link') return renderText(node);
  return (node.children ? node.children.map(renderInline).join('') : renderText(node)) || renderText(node);
}

function isSafeHref(url: string): boolean {
  const value = url.trim();
  if (!value || value.startsWith('//')) return false;
  return /^(https?:\/\/|\/|#|mailto:)/i.test(value);
}

function renderNode(node: any): string {
  if (!node || typeof node !== 'object') return '';
  switch (node.type) {
    case 'paragraph':
      return `<p>${(node.children || []).map(renderInline).join('')}</p>`;
    case 'heading': {
      const level = [2, 3, 4, 5, 6].includes(Number(node.level)) ? Number(node.level) : 2;
      return `<h${level}>${(node.children || []).map(renderInline).join('')}</h${level}>`;
    }
    case 'list': {
      const tag = node.format === 'ordered' ? 'ol' : 'ul';
      return `<${tag}>${(node.children || []).map(renderNode).join('')}</${tag}>`;
    }
    case 'list-item':
      return `<li>${(node.children || []).map((child: any) => (child.type === 'paragraph' ? renderNode(child) : renderInline(child))).join('')}</li>`;
    case 'quote':
      return `<blockquote>${(node.children || []).map(renderInline).join('')}</blockquote>`;
    case 'code':
      return `<pre><code>${(node.children || []).map((child: any) => escapeHtml(child.text ?? '')).join('')}</code></pre>`;
    case 'image': {
      const url = String(node.file?.url || node.url || '');
      if (!isSafeHref(url)) return '';
      const alt = escapeHtml(node.alt || '');
      return `<figure><img src="${escapeHtml(url)}" alt="${alt}" loading="lazy" decoding="async" /></figure>`;
    }
    case 'link': {
      const url = String(node.url || '');
      if (!isSafeHref(url)) return escapeHtml((node.children || []).map((c: any) => c.text || '').join(''));
      return `<p><a href="${escapeHtml(url)}" rel="noopener noreferrer">${(node.children || []).map(renderInline).join('')}</a></p>`;
    }
    default: {
      const inline = (node.children || []).map(renderInline).join('');
      const text = node.text ? renderText(node) : '';
      return inline || text ? `<p>${inline || text}</p>` : '';
    }
  }
}

export function renderBlocks(blocks: unknown): string {
  if (!blocks) return '';
  const source = typeof blocks === 'string' ? safeParse(blocks) : blocks;
  if (!Array.isArray(source)) return '';
  return source.map(renderNode).join('');
}

function safeParse(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
