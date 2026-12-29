// Turns pasted HTML into the blog's Markdown, so tags never show on the page.
const TAG = /<\/?(h[1-6]|p|ul|ol|li|strong|b|em|i|a|br|div|span|table|tr|td|th|blockquote|pre|details|summary|section|article)\b[^>]*>/i;

export default function htmlToMarkdown(content = '') {
  if (!TAG.test(content.replace(/```[\s\S]*?```/g, ''))) return content;
  const body = new DOMParser().parseFromString(content, 'text/html').body;

  const walk = (node) => {
    if (node.nodeType === 3) return node.nodeValue.replace(/[ \t]*\n\s*/g, node.parentNode === body ? '\n' : ' ');
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'iframe'].includes(tag)) return '';
    if (tag === 'pre') return `\n\n\`\`\`\n${node.textContent}\n\`\`\`\n\n`;
    const inner = [...node.childNodes].map(walk).join('');
    const text = inner.trim();
    if (!text) return tag === 'br' ? '\n' : inner;
    if (tag === 'h1' || tag === 'h2') return `\n\n## ${text}\n\n`;
    if (/^h[3-6]$/.test(tag) || tag === 'summary') return `\n\n### ${text}\n\n`;
    if (tag === 'li') return `\n- ${text.replace(/\s*\n\s*/g, ' ')}`;
    if (tag === 'strong' || tag === 'b') return `**${text}** `;
    if (tag === 'a' && node.getAttribute('href')) return `[${text}](${node.getAttribute('href')})`;
    if (tag === 'blockquote') return `\n\n> ${text.replace(/\n+/g, ' ')}\n\n`;
    if (tag === 'tr') return `\n| ${[...node.children].map((c) => c.textContent.trim()).join(' | ')} |`;
    if (['p', 'div', 'ul', 'ol', 'table', 'details', 'section', 'article'].includes(tag)) return `\n\n${inner.trim()}\n\n`;
    return inner;
  };

  return [...body.childNodes].map(walk).join('').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
