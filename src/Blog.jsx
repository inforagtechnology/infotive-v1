import htmlToMarkdown from './htmlToMarkdown.js';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from './api.js';
import SiteLayout from './components/SiteLayout.jsx';
import './blog.css';

const CATEGORIES = ['All', 'Design', 'Development', 'Business Intelligence', 'News', 'Analytics', 'Strategy'];

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/* Safe, lightweight Markdown-to-JSX renderer (no dangerouslySetInnerHTML!) */
function renderInline(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)$/);
    if (linkMatch) {
      return (
        <a key={i} href={linkMatch[2]} target={linkMatch[2].startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

export function RichContent({ content = '' }) {
  const markdown = htmlToMarkdown(content || '');
  const blocks = useMemo(() => {
    const lines = String(markdown).replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.trim().startsWith('```')) {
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
      if (!line.trim()) {
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        out.push({ type: 'h3', text: line.slice(4) });
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        out.push({ type: 'h2', text: line.slice(3) });
        i++;
        continue;
      }
      if (line.startsWith('# ')) {
        out.push({ type: 'h2', text: line.slice(2) });
        i++;
        continue;
      }
      if (line.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) {
          const cells = lines[i++].replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
          if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        }
        out.push({ type: 'table', rows });
        continue;
      }
      if (line.startsWith('> ')) {
        const q = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          q.push(lines[i].slice(2));
          i++;
        }
        out.push({ type: 'quote', text: q.join(' ') });
        continue;
      }
      if (/^[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^[-*]\s+/, ''));
          i++;
        }
        out.push({ type: 'ul', items });
        continue;
      }
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].startsWith('#') &&
        !lines[i].startsWith('|') &&
        !lines[i].startsWith('> ') &&
        !lines[i].trim().startsWith('```') &&
        !/^[-*]\s+/.test(lines[i])
      ) {
        para.push(lines[i]);
        i++;
      }
      out.push({ type: 'p', text: para.join(' ') });
    }
    return out;
  }, [markdown]);

  const block = (b, k) => {
    if (b.type === 'h3') return <h3 key={k}>{renderInline(b.text)}</h3>;
    if (b.type === 'quote') return <blockquote key={k}>{renderInline(b.text)}</blockquote>;
    if (b.type === 'code') return <pre key={k}><code>{b.text}</code></pre>;
    if (b.type === 'ul') return <ul key={k} className="iv-checks">{b.items.map((t, n) => <li key={n}>{renderInline(t)}</li>)}</ul>;
    if (b.type === 'table') return (
      <div key={k} className="iv-table"><table>
        <thead><tr>{b.rows[0]?.map((c, n) => <th key={n}>{renderInline(c)}</th>)}</tr></thead>
        <tbody>{b.rows.slice(1).map((r, n) => <tr key={n}>{r.map((c, m) => <td key={m}>{renderInline(c)}</td>)}</tr>)}</tbody>
      </table></div>
    );
    return <p key={k}>{renderInline(b.text)}</p>;
  };

  let num = 0;
  return (
    <div className="iv-prose">
      {toSections(blocks).map((sec, s) => {
        if (sec.title === null) return <div key={s}>{sec.body.map(block)}</div>;
        const faq = /faq|frequently asked/i.test(sec.title);
        const end = /^conclusion/i.test(sec.title);
        const groups = [];
        if (faq) sec.body.forEach((b) => (b.type === 'h3' || b.text?.trim().endsWith('?') ? groups.push({ q: b.text.replace(/\*\*/g, ''), a: [] }) : groups.at(-1)?.a.push(b)));
        return (
          <section key={s} id={`sec-${s}`} className={end ? 'iv-conclusion' : ''}>
            <h2>{!faq && !end && <span className="iv-num">{String(++num).padStart(2, '0')}</span>}{renderInline(sec.title)}</h2>
            {faq ? groups.map((g, n) => <details key={n} className="iv-faq"><summary>{g.q}</summary>{g.a.map(block)}</details>) : sec.body.map(block)}
          </section>
        );
      })}
    </div>
  );
}

function toSections(blocks) {
  const out = [{ title: null, body: [] }];
  blocks.forEach((b) => (b.type === 'h2' ? out.push({ title: b.text, body: [] }) : out.at(-1).body.push(b)));
  return out;
}

function Toc({ content, progress }) {
  const items = [...htmlToMarkdown(String(content)).replace(/```[\s\S]*?```/g, '').matchAll(/^##? (.+)$/gm)].map((m) => m[1].trim());
  const [active, setActive] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      let cur = 0;
      items.forEach((_, i) => {
        if (document.getElementById(`sec-${i + 1}`)?.getBoundingClientRect().top < 160) cur = i + 1;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [content]);
  const go = (i) => (i ? document.getElementById(`sec-${i}`) : document.querySelector('.iv-prose'))?.scrollIntoView({ behavior: 'smooth' });
  return (
    <aside className="iv-toc">
      <div className="iv-toc-head"><span>Table of contents</span><span>{progress}% read</span></div>
      <div className="iv-toc-bar"><i style={{ width: `${progress}%` }} /></div>
      {['Introduction', ...items].map((t, i) => (
        <button key={i} type="button" className={active === i ? 'is-active' : ''} onClick={() => go(i)}>{t}</button>
      ))}
      <Link to="/contact-page" className="iv-btn-primary">Book a strategy call</Link>
    </aside>
  );
}

function PostMedia({ image, title }) {
  if (image) return <img src={image} alt={title} loading="lazy" />;
  return (
    <div className="iv-placeholder-media">
      <img src="/infotive/infotive logo-white.png" alt="Infotive Solutions" />
    </div>
  );
}

export function LatestBlogsStrip() {
  const { data, loading } = useFetch('/posts?status=published&limit=3');
  if (loading || !data || data.length === 0) return null;

  return (
    <section className="iv-insights-embed" aria-label="Latest published articles">
      <div className="iv-insights-embed-head">
        <div>
          <p className="iv-eyebrow" style={{ marginBottom: 6 }}>Latest from Our Team</p>
          <h2>Recently Published Blogs</h2>
        </div>
        <Link to="/blog" className="iv-btn-primary">View All Blogs →</Link>
      </div>
      <div className="iv-grid">
        {data.map((p) => (
          <Link key={p._id} to={`/blog/${p.slug}`} className="iv-card">
            <div className="iv-card-media">
              <PostMedia image={p.image} title={p.title} />
            </div>
            <div className="iv-card-body">
              <div className="iv-meta-row">
                <span className="iv-cat-badge">{p.category || 'Development'}</span>
                <span>{p.readTime || 1} min read</span>
              </div>
              <h3>{p.title}</h3>
              {p.excerpt && <p>{p.excerpt}</p>}
              <div className="iv-card-foot">
                <span>{p.author || 'Infotive Team'}</span>
                <span>{formatDate(p.createdAt)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Blog() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const { data, error, loading } = useFetch('/posts?status=published');

  useEffect(() => {
    document.title = 'Blog | Infotive Solutions';
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.filter((p) => {
      const catOk = category === 'All' || (p.category || 'Development') === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [data, category, query]);

  const featured = filtered.length > 0 && category === 'All' && !query.trim() ? filtered[0] : null;
  const gridPosts = featured ? filtered.slice(1) : filtered;

  return (
    <SiteLayout title="Blog | Infotive Solutions">
    <div className="iv-page">
      <main className="iv-container">
        {/* <div className="iv-hero">
          <p className="iv-eyebrow">Infotive Journal</p>
          <h1>Ideas, engineering &amp; product insights.</h1>
          <p>
            Deep dives on UI/UX design, web and mobile engineering, AI systems, and scaling digital products — published directly by the Infotive Solutions team.
          </p>
          <p><strong>{data?.length || 0}</strong> published guides, <strong>{new Set((data || []).map((p) => p.category)).size}</strong> active topics</p>
        </div> */}

        <div className="iv-light">
        <div className="iv-toolbar">
          <div className="iv-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`iv-pill${category === cat ? ' is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="iv-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              placeholder="Search articles or tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="iv-empty">
            <h3>Loading articles…</h3>
            <p>Fetching the latest stories from Infotive Solutions.</p>
          </div>
        )}

        {error && (
          <div className="iv-empty">
            <h3>Unable to load articles</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="iv-empty">
            <h3>No articles published yet</h3>
            <p>
              {query || category !== 'All'
                ? 'Try clearing your search or choosing another category.'
                : 'Log in to the Admin Dashboard to publish your first blog post.'}
            </p>
            <div style={{ marginTop: 18 }}>
              <Link to="/admin" className="iv-btn-primary">Open Admin Dashboard →</Link>
            </div>
          </div>
        )}

        {featured && (
          <Link to={`/blog/${featured.slug}`} className="iv-featured">
            <div className="iv-featured-media">
              <PostMedia image={featured.image} title={featured.title} />
            </div>
            <div className="iv-featured-body">
              <div className="iv-meta-row">
                <span className="iv-cat-badge">{featured.category || 'Development'}</span>
                <span>Featured</span>
                <span>•</span>
                <span>{formatDate(featured.createdAt)}</span>
                <span>•</span>
                <span>{featured.readTime || 1} min read</span>
              </div>
              <h2>{featured.title}</h2>
              {featured.excerpt && <p>{featured.excerpt}</p>}
              <span className="iv-read-more">Read article →</span>
            </div>
          </Link>
        )}

        {gridPosts.length > 0 && (
          <div className="iv-grid">
            {gridPosts.map((p) => (
              <Link key={p._id} to={`/blog/${p.slug}`} className="iv-card">
                <div className="iv-card-media">
                  <PostMedia image={p.image} title={p.title} />
                </div>
                <div className="iv-card-body">
                  <div className="iv-meta-row">
                    <span className="iv-cat-badge">{p.category || 'Development'}</span>
                    <span>{p.readTime || 1} min read</span>
                  </div>
                  <h3>{p.title}</h3>
                  {p.excerpt && <p>{p.excerpt}</p>}
                  <div className="iv-card-foot">
                    <span>{p.author || 'Infotive Team'}</span>
                    <span>{p.views || 0} views • {formatDate(p.createdAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        </div>
      </main>
    </div>
    </SiteLayout>
  );
}

export function Post() {
  const { slug } = useParams();
  const { data, error, loading } = useFetch(`/posts/${slug}`);
  const { data: allPosts } = useFetch('/posts?status=published&limit=4');
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (data?.title) document.title = `${data.title} | Infotive Solutions`;
  }, [data?.title]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const related = useMemo(
    () => (allPosts || []).filter((p) => p.slug !== slug).slice(0, 3),
    [allPosts, slug]
  );

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard restrictions */
    }
  };

  return (
    <SiteLayout title="Article | Infotive Solutions">
    <div className="iv-page">
      <div className="iv-progress" style={{ width: `${progress}%` }} />

      <main className="iv-article-wrap has-toc">
        <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <Link to="/blog" className="iv-btn-ghost">← All Articles</Link>
          <button type="button" className="iv-btn-ghost" onClick={share}>
            {copied ? 'Link Copied!' : 'Share Article'}
          </button>
        </div>

        {loading && (
          <div className="iv-empty" style={{ marginTop: 28 }}>
            <h3>Loading article…</h3>
          </div>
        )}

        {error && (
          <div className="iv-empty" style={{ marginTop: 28 }}>
            <h3>Article not found</h3>
            <p>{error}</p>
          </div>
        )}

        {data && (
          <article>
            <div className="iv-article-head">
              <div className="iv-meta-row">
                <span className="iv-cat-badge">{data.category || 'Development'}</span>
                <span>{formatDate(data.createdAt)}</span>
                <span>•</span>
                <span>{data.readTime || 1} min read</span>
                <span>•</span>
                <span>{data.views || 1} views</span>
                {data.updatedAt && <span>Updated {formatDate(data.updatedAt)}</span>}
              </div>
              <h1>{data.title}</h1>
              {data.excerpt && <p className="iv-article-excerpt">{data.excerpt}</p>}
              <div className="iv-meta-row">
                <span>Written by <strong style={{ color: '#fff' }}>{data.author || 'Infotive Team'}</strong></span>
              </div>
            </div>

            {data.image && <img src={data.image} alt={data.title} className="iv-article-cover" />}

            <RichContent content={data.content} />

            {data.tags?.length > 0 && (
              <div className="iv-tags">
                {data.tags.map((tag) => (
                  <span key={tag} className="iv-tag">#{tag}</span>
                ))}
              </div>
            )}
          </article>
        )}

        </div>
        {data && <Toc content={data.content} progress={progress} />}

        {related.length > 0 && (
          <section className="iv-more">
            <h2 style={{ fontSize: 24, fontWeight: 500, marginBottom: 20 }}>More from Infotive Solutions</h2>
            <div className="iv-grid">
              {related.map((p) => (
                <Link key={p._id} to={`/blog/${p.slug}`} className="iv-card">
                  <div className="iv-card-media" style={{ height: 150 }}>
                    <PostMedia image={p.image} title={p.title} />
                  </div>
                  <div className="iv-card-body">
                    <span className="iv-cat-badge">{p.category || 'Development'}</span>
                    <h3 style={{ fontSize: 16 }}>{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
    </SiteLayout>
  );
}
