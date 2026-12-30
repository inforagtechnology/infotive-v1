// Category definitions, routing helpers, URL sanitization, and HTML/Markdown AST parser
// for the Infotive Solutions editorial Blog UI.

export const BRAND = {
  name: 'Infotive',
  fullName: 'Infotive Solutions',
  email: 'infotivesolutions@gmail.com',
  contactPath: '/contact-page',
  blogBase: '/blog',
  tagline: 'AI Automation, Web Engineering & Product Design',
  about:
    'Infotive Solutions partners with startups and enterprises to design, build, and scale AI-powered software, modern web platforms, and high-converting digital products.',
};

export const CORE_CATEGORIES = [
  'AI Automation',
  'Development',
  'Design',
  'Web Design & Dev',
  'Strategy',
  'Analytics',
  'Business Intelligence',
  'News',
];

export const CATEGORY_STYLES = {
  'AI Automation': { bg: '#fff3e8', text: '#b84f00', border: '#ffd5b3' },
  Development: { bg: '#eef6ff', text: '#1d4ed8', border: '#cfe2ff' },
  'Web Design & Dev': { bg: '#eef6ff', text: '#1d4ed8', border: '#cfe2ff' },
  Design: { bg: '#fdf2f8', text: '#be185d', border: '#fbcfe8' },
  Strategy: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  Analytics: { bg: '#f5f3ff', text: '#6d28d9', border: '#ddd6fe' },
  'Business Intelligence': { bg: '#ecfeff', text: '#0e7490', border: '#a5f3fc' },
  SEO: { bg: '#fefce8', text: '#a16207', border: '#fef08a' },
  'Digital Marketing': { bg: '#fff1f2', text: '#be123c', border: '#fecdd3' },
  News: { bg: '#f5f6f7', text: '#334155', border: '#e2e8f0' },
};

export function getCategoryStyle(category = '') {
  return (
    CATEGORY_STYLES[category] || {
      bg: '#fff3e8',
      text: '#b84f00',
      border: '#ffd5b3',
    }
  );
}

export function categoryToSlug(category = '') {
  return (
    String(category)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'general'
  );
}

export function slugToCategoryLabel(slug = '', availableCategories = []) {
  const target = categoryToSlug(slug);
  const found = availableCategories.find((cat) => categoryToSlug(cat) === target);
  if (found) return found;
  return String(slug)
    .split('-')
    .filter(Boolean)
    .map((w) => (w.length <= 3 && ['ai', 'seo', 'ux', 'ui', 'mvp', 'bi', 'b2b'].includes(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

export function resolvePostCategory(post = {}) {
  const explicit = String(post.category || '').trim();
  if (explicit && explicit.toLowerCase() !== 'general' && explicit.toLowerCase() !== 'uncategorized') {
    return explicit;
  }
  const haystack = `${post.title || ''} ${post.slug || ''} ${post.excerpt || ''} ${(post.content || '').slice(0, 800)}`.toLowerCase();
  if (/\b(ai|llm|agent|automation|gpt|machine learning|ml|chatbot|rag)\b/.test(haystack)) return 'AI Automation';
  if (/\b(ui|ux|design|figma|prototype|branding|wireframe|redesign)\b/.test(haystack)) return 'Design';
  if (/\b(seo|ranking|search engine|backlink|keyword|local seo)\b/.test(haystack)) return 'SEO';
  if (/\b(analytics|dashboard|bi|power bi|tableau|data|metrics|reporting)\b/.test(haystack)) return 'Analytics';
  if (/\b(strategy|mvp|startup|growth|roadmap|product discovery|scaling)\b/.test(haystack)) return 'Strategy';
  if (/\b(news|announcement|launch|release|update)\b/.test(haystack)) return 'News';
  return 'Development';
}

export function getPostUrl(post = {}) {
  const catSlug = categoryToSlug(resolvePostCategory(post));
  return `/blog/${catSlug}/${post.slug}`;
}

export function getCategoryUrl(category = '') {
  if (!category || category === 'All' || category === 'All Articles') return '/blog';
  return `/blog/category/${categoryToSlug(category)}`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function computeReadTime(post = {}) {
  if (post.readTime && Number.isFinite(Number(post.readTime)) && Number(post.readTime) > 0) {
    return Math.round(Number(post.readTime));
  }
  const text = String(post.content || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 1;
  return Math.max(1, Math.ceil(text.split(' ').length / 200));
}

export function slugifyHeading(text = '') {
  return (
    String(text)
      .replace(/[*_`~]/g, '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

export function sanitizeUrl(raw = '') {
  const url = String(raw || '').trim();
  if (!url) return '';
  if (url.startsWith('/') || url.startsWith('#')) return url;
  try {
    const parsed = new URL(url, 'https://infotivesolutions.com');
    if (['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      return url;
    }
    return '';
  } catch {
    return '';
  }
}

export function isInternalRoute(href = '') {
  if (!href) return false;
  if (href.startsWith('#')) return false;
  return (
    href.startsWith('/services') ||
    href.startsWith('/blog') ||
    href.startsWith('/contact') ||
    href.startsWith('/cases') ||
    href.startsWith('/insights') ||
    href.startsWith('/company-repo') ||
    href.startsWith('/industries-rep') ||
    href.startsWith('/p/')
  );
}

function stripTags(str = '') {
  return String(str).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

const HTML_TAG_RE = /<\/?(h[1-6]|p|ul|ol|li|strong|b|em|i|a|br|div|span|table|thead|tbody|tr|td|th|blockquote|pre|code|figure|figcaption|img|details|summary|section|article)\b[^>]*>/i;

function parseHtmlToBlocks(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const body = doc.body;
  const blocks = [];

  const getInlineText = (node) => {
    if (node.nodeType === 3) return node.nodeValue || '';
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'iframe'].includes(tag)) return '';
    if (tag === 'br') return '\n';
    if (tag === 'code') return `\`${node.textContent || ''}\``;
    const inner = [...node.childNodes].map(getInlineText).join('');
    if (tag === 'strong' || tag === 'b') return inner.trim() ? `**${inner.trim()}**` : '';
    if (tag === 'em' || tag === 'i') return inner.trim() ? `*${inner.trim()}*` : '';
    if (tag === 'a') {
      const href = sanitizeUrl(node.getAttribute('href') || '');
      if (href && inner.trim()) return `[${inner.trim()}](${href})`;
      return inner;
    }
    return inner;
  };

  const walk = (node) => {
    if (node.nodeType === 3) {
      const t = (node.nodeValue || '').trim();
      if (t) blocks.push({ type: 'p', text: t });
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (['script', 'style', 'iframe', 'noscript'].includes(tag)) return;

    if (tag === 'figure') {
      const img = node.querySelector('img');
      const caption = node.querySelector('figcaption')?.textContent?.trim() || '';
      if (img) {
        const src = sanitizeUrl(img.getAttribute('src') || '');
        if (src) {
          blocks.push({ type: 'image', src, alt: img.getAttribute('alt') || caption || 'Article image', caption });
        }
      }
      return;
    }

    if (tag === 'img') {
      const src = sanitizeUrl(node.getAttribute('src') || '');
      if (src) {
        blocks.push({ type: 'image', src, alt: node.getAttribute('alt') || 'Article image', caption: '' });
      }
      return;
    }

    if (tag === 'pre') {
      blocks.push({ type: 'code', text: (node.textContent || '').replace(/\n$/, '') });
      return;
    }

    if (tag === 'h1' || tag === 'h2') {
      const text = stripTags(node.innerHTML);
      if (text) blocks.push({ type: 'h2', text });
      return;
    }

    if (/^h[3-6]$/.test(tag)) {
      const text = stripTags(node.innerHTML);
      if (text) blocks.push({ type: 'h3', text });
      return;
    }

    if (tag === 'blockquote') {
      const text = [...node.childNodes].map(getInlineText).join(' ').replace(/\s+/g, ' ').trim();
      if (text) blocks.push({ type: 'quote', text });
      return;
    }

    if (tag === 'ul' || tag === 'ol') {
      const items = [...node.querySelectorAll(':scope > li')]
        .map((li) => [...li.childNodes].map(getInlineText).join('').replace(/\s+/g, ' ').trim())
        .filter(Boolean);
      if (items.length) blocks.push({ type: tag, items });
      return;
    }

    if (tag === 'table') {
      const rows = [...node.querySelectorAll('tr')].map((tr) =>
        [...tr.children].map((cell) => [...cell.childNodes].map(getInlineText).join('').replace(/\s+/g, ' ').trim())
      ).filter((r) => r.length > 0);
      if (rows.length) blocks.push({ type: 'table', rows });
      return;
    }

    if (tag === 'details') {
      const summary = node.querySelector('summary')?.textContent?.trim() || '';
      const clone = node.cloneNode(true);
      clone.querySelector('summary')?.remove();
      const bodyText = [...clone.childNodes].map(getInlineText).join(' ').replace(/\s+/g, ' ').trim();
      if (summary) {
        blocks.push({ type: 'h3', text: summary });
        if (bodyText) blocks.push({ type: 'p', text: bodyText });
      }
      return;
    }

    if (tag === 'p') {
      const imgs = [...node.querySelectorAll('img')];
      if (imgs.length > 0 && !stripTags(node.innerHTML)) {
        imgs.forEach((img) => {
          const src = sanitizeUrl(img.getAttribute('src') || '');
          if (src) blocks.push({ type: 'image', src, alt: img.getAttribute('alt') || 'Article image', caption: '' });
        });
        return;
      }
      const text = [...node.childNodes].map(getInlineText).join('').replace(/\s+/g, ' ').trim();
      if (text) blocks.push({ type: 'p', text });
      imgs.forEach((img) => {
        const src = sanitizeUrl(img.getAttribute('src') || '');
        if (src) blocks.push({ type: 'image', src, alt: img.getAttribute('alt') || 'Article image', caption: '' });
      });
      return;
    }

    if (['div', 'section', 'article', 'main'].includes(tag)) {
      [...node.childNodes].forEach(walk);
      return;
    }

    const fallback = getInlineText(node).trim();
    if (fallback) blocks.push({ type: 'p', text: fallback });
  };

  [...body.childNodes].forEach(walk);
  return blocks;
}

function parseMarkdownToBlocks(markdown = '') {
  const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i++;
      }
      out.push({ type: 'code', text: code.join('\n') });
      i++;
      continue;
    }

    if (!trimmed) {
      i++;
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/);
    if (imgMatch) {
      const src = sanitizeUrl(imgMatch[2]);
      if (src) out.push({ type: 'image', src, alt: imgMatch[1] || 'Article image', caption: imgMatch[3] || '' });
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      out.push({ type: 'h3', text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      out.push({ type: 'h2', text: line.slice(3).trim() });
      i++;
      continue;
    }

    if (line.startsWith('# ')) {
      out.push({ type: 'h2', text: line.slice(2).trim() });
      i++;
      continue;
    }

    if (trimmed.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|\s*$/g, '')
          .split('|')
          .map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      if (rows.length) out.push({ type: 'table', rows });
      continue;
    }

    if (trimmed.startsWith('> ')) {
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        q.push(lines[i].trim().slice(2));
        i++;
      }
      out.push({ type: 'quote', text: q.join(' ') });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      out.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      out.push({ type: 'ol', items });
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('#') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('> ') &&
      !lines[i].trim().startsWith('```') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    out.push({ type: 'p', text: para.join(' ') });
  }

  return out;
}

export function parseArticleContent(content = '') {
  const raw = String(content || '');
  const isHtml = HTML_TAG_RE.test(raw.replace(/```[\s\S]*?```/g, ''));
  const rawBlocks = isHtml ? parseHtmlToBlocks(raw) : parseMarkdownToBlocks(raw);

  // Assign stable, unique anchor IDs to all H2 & H3 headings
  const usedIds = new Map();
  const makeId = (text) => {
    const base = slugifyHeading(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const blocks = rawBlocks.map((b) => {
    if (b.type === 'h2' || b.type === 'h3') {
      return { ...b, id: makeId(b.text) };
    }
    return b;
  });

  // Group into sections by H2 to detect Conclusion and FAQ sections cleanly
  const sections = [{ title: null, id: null, kind: 'intro', blocks: [] }];
  blocks.forEach((b) => {
    if (b.type === 'h2') {
      const isFaq = /\b(faq|frequently asked)\b/i.test(b.text);
      const isConclusion = /^conclusion\b/i.test(b.text.trim());
      sections.push({
        title: b.text,
        id: b.id,
        kind: isFaq ? 'faq' : isConclusion ? 'conclusion' : 'section',
        blocks: [],
      });
    } else {
      sections.at(-1).blocks.push(b);
    }
  });

  // Extract FAQ pairs from any FAQ section
  const faqItems = [];
  sections.forEach((sec) => {
    if (sec.kind !== 'faq') return;
    sec.blocks.forEach((b) => {
      if (b.type === 'h3' || (b.type === 'p' && /\?$/.test(b.text.replace(/\*\*/g, '').trim()) && b.text.length < 220)) {
        faqItems.push({ q: b.text.replace(/\*\*/g, '').trim(), aBlocks: [] });
      } else if (faqItems.length > 0) {
        faqItems.at(-1).aBlocks.push(b);
      }
    });
  });

  // Build Table of Contents (skip FAQ sub-questions as H3 to keep TOC clean)
  const toc = [];
  sections.forEach((sec) => {
    if (sec.title && sec.id) {
      toc.push({ id: sec.id, text: sec.title.replace(/[*_`]/g, ''), level: 2 });
    }
    if (sec.kind !== 'faq') {
      sec.blocks.forEach((b) => {
        if (b.type === 'h3' && b.id) {
          toc.push({ id: b.id, text: b.text.replace(/[*_`]/g, ''), level: 3 });
        }
      });
    }
  });

  const sectionCount = sections.filter((s) => s.title).length;

  return { blocks, sections, toc, faqItems, sectionCount };
}
