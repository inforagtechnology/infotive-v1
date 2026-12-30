import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { isInternalRoute, parseArticleContent, sanitizeUrl } from './blogUtils.js';

function SmartLink({ href, children, className }) {
  const safeHref = sanitizeUrl(href);
  if (!safeHref) return <span>{children}</span>;
  if (safeHref.startsWith('#')) {
    return (
      <a href={safeHref} className={className}>
        {children}
      </a>
    );
  }
  if (isInternalRoute(safeHref)) {
    return (
      <Link to={safeHref} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={safeHref} target="_blank" rel="noreferrer noopener" className={className}>
      {children}
    </a>
  );
}

export function renderInline(text) {
  const tokens = String(text || '').split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#080d10]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          className="rounded-md bg-[#f5f6f7] border border-[#e5e7eb] px-1.5 py-0.5 font-mono text-[0.87em] text-[#b84f00]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <SmartLink
          key={i}
          href={linkMatch[2]}
          className="font-medium text-[#c25700] underline decoration-[#ff7a00]/40 underline-offset-4 transition-colors hover:text-[#ff7a00] hover:decoration-[#ff7a00]"
        >
          {linkMatch[1]}
        </SmartLink>
      );
    }
    return part;
  });
}

function renderInlineLight(text) {
  const tokens = String(text || '').split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic text-white/90">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={i} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.87em] text-[#ff9c42]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <SmartLink
          key={i}
          href={linkMatch[2]}
          className="font-medium text-[#ff9c42] underline decoration-[#ff9c42]/40 underline-offset-4 transition-colors hover:text-white"
        >
          {linkMatch[1]}
        </SmartLink>
      );
    }
    return part;
  });
}

function CodeBlock({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard restrictions */
    }
  };
  return (
    <div className="group relative my-7 overflow-hidden rounded-2xl border border-white/10 bg-[#080d10] shadow-[0_14px_34px_rgba(8,13,16,0.12)]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a00]/70" />
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11.5px] font-medium text-white/75 transition-colors hover:border-[#ff7a00]/60 hover:bg-[#ff7a00]/15 hover:text-white"
        >
          {copied ? <Check size={12} className="text-[#4ade80]" /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto p-5 font-mono text-[13.5px] leading-[1.68] text-[#e5e7eb]">
        <code>{text}</code>
      </pre>
    </div>
  );
}

export function BlockRenderer({ block, inverted = false }) {
  const inline = inverted ? renderInlineLight : renderInline;

  switch (block.type) {
    case 'h3':
      return (
        <h3
          id={block.id}
          className={`scroll-mt-28 mt-8 mb-3 text-[21px] sm:text-[23px] font-semibold tracking-[-0.02em] leading-[1.3] ${
            inverted ? 'text-white' : 'text-[#080d10]'
          }`}
        >
          {inline(block.text)}
        </h3>
      );

    case 'p':
      return (
        <p
          className={`mb-5 text-[16.5px] sm:text-[17.5px] leading-[1.8] ${
            inverted ? 'text-white/80' : 'text-[#2e3840]'
          }`}
        >
          {inline(block.text)}
        </p>
      );

    case 'quote':
      return (
        <blockquote
          className={`relative my-7 rounded-2xl border-l-4 border-[#ff7a00] px-6 py-5 sm:px-7 sm:py-6 text-[17px] leading-[1.72] italic ${
            inverted
              ? 'bg-white/[0.06] text-white/90'
              : 'bg-[#f5f6f7] text-[#1a242b] shadow-[inset_0_0_0_1px_rgba(8,13,16,0.04)]'
          }`}
        >
          {inline(block.text)}
        </blockquote>
      );

    case 'code':
      return <CodeBlock text={block.text} />;

    case 'ul':
      return (
        <ul className="my-5 space-y-2.5 pl-0 list-none">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 text-[16.5px] leading-[1.75] ${
                inverted ? 'text-white/80' : 'text-[#2e3840]'
              }`}
            >
              <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#ff7a00]" aria-hidden="true" />
              <span>{inline(item)}</span>
            </li>
          ))}
        </ul>
      );

    case 'ol':
      return (
        <ol className="my-5 space-y-3 pl-0 list-none counter-reset-[item]">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 text-[16.5px] leading-[1.75] ${
                inverted ? 'text-white/80' : 'text-[#2e3840]'
              }`}
            >
              <span className="mt-[3px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff7a00]/12 text-[12px] font-bold text-[#c25700]">
                {idx + 1}
              </span>
              <span>{inline(item)}</span>
            </li>
          ))}
        </ol>
      );

    case 'table':
      return (
        <div className="my-7 overflow-x-auto rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_2px_12px_rgba(8,13,16,0.03)]">
          <table className="w-full min-w-[520px] border-collapse text-left text-[14.5px]">
            <thead>
              <tr className="border-b border-[#e5e7eb] bg-[#f5f6f7]">
                {(block.rows[0] || []).map((cell, ci) => (
                  <th
                    key={ci}
                    className="px-4 py-3.5 font-semibold text-[#080d10] whitespace-nowrap"
                  >
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.slice(1).map((row, ri) => (
                <tr key={ri} className="border-b border-[#eef0f2] last:border-b-0 even:bg-[#fafbfb]">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-[#374151] leading-[1.6]">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'image':
      return (
        <figure className="my-8 overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f5f6f7]">
          <div className="aspect-[16/10] w-full max-h-[520px] overflow-hidden bg-[#f5f6f7]">
            <img
              src={block.src}
              alt={block.alt || 'Article visual'}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="border-t border-[#e5e7eb] bg-white px-5 py-3 text-center text-[13px] text-[#5c6770]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
}

export function FaqAccordion({ items = [] }) {
  const [openIdx, setOpenIdx] = useState(null);
  if (!items.length) return null;
  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <details
            key={idx}
            open={isOpen}
            className="group overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white transition-colors open:border-[#ff7a00]/45 open:shadow-[0_8px_24px_rgba(8,13,16,0.05)]"
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                setOpenIdx(isOpen ? null : idx);
              }}
              className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold text-[#080d10] [&::-webkit-details-marker]:hidden"
            >
              <span>{item.q}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f6f7] text-[#080d10] transition-transform duration-200 group-open:rotate-180 group-open:bg-[#ff7a00] group-open:text-white">
                <ChevronDown size={16} />
              </span>
            </summary>
            <div className="border-t border-[#f0f1f3] px-5 pt-4 pb-2">
              {item.aBlocks.map((b, bi) => (
                <BlockRenderer key={bi} block={b} />
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}

export function RichContent({ content = '', parsed: externalParsed }) {
  const parsed = useMemo(
    () => externalParsed || parseArticleContent(content),
    [content, externalParsed]
  );

  return (
    <div className="iv-rich-content">
      {parsed.sections.map((sec, sIdx) => {
        if (sec.kind === 'intro') {
          return (
            <div key={sIdx}>
              {sec.blocks.map((b, bi) => (
                <BlockRenderer key={bi} block={b} />
              ))}
            </div>
          );
        }

        if (sec.kind === 'conclusion') {
          return (
            <section
              key={sIdx}
              id={sec.id}
              className="scroll-mt-28 my-10 relative overflow-hidden rounded-3xl bg-[#080d10] px-7 py-8 sm:px-9 sm:py-10 text-white shadow-[0_20px_50px_rgba(8,13,16,0.16)]"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ff7a00]/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#ff9c42]">
                  Key Wrap-Up
                </p>
                <h2 className="mb-4 text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2] text-white">
                  {sec.title}
                </h2>
                {sec.blocks.map((b, bi) => (
                  <BlockRenderer key={bi} block={b} inverted />
                ))}
              </div>
            </section>
          );
        }

        if (sec.kind === 'faq') {
          const sectionFaqs = [];
          sec.blocks.forEach((b) => {
            if (b.type === 'h3' || (b.type === 'p' && /\?$/.test(b.text.replace(/\*\*/g, '').trim()) && b.text.length < 220)) {
              sectionFaqs.push({ q: b.text.replace(/\*\*/g, '').trim(), aBlocks: [] });
            } else if (sectionFaqs.length > 0) {
              sectionFaqs.at(-1).aBlocks.push(b);
            }
          });
          return (
            <section key={sIdx} id={sec.id} className="scroll-mt-28 my-12">
              <h2 className="mb-6 flex items-center gap-3 border-b border-[#e5e7eb] pb-3 text-[25px] sm:text-[29px] font-semibold tracking-[-0.025em] leading-[1.22] text-[#080d10]">
                <span className="h-7 w-1.5 shrink-0 rounded-full bg-[#ff7a00]" aria-hidden="true" />
                <span>{sec.title}</span>
              </h2>
              {sectionFaqs.length > 0 ? (
                <FaqAccordion items={sectionFaqs} />
              ) : (
                sec.blocks.map((b, bi) => <BlockRenderer key={bi} block={b} />)
              )}
            </section>
          );
        }

        return (
          <section key={sIdx} id={sec.id} className="scroll-mt-28 my-10">
            <h2 className="mb-5 flex items-center gap-3 border-b border-[#e5e7eb] pb-3 text-[25px] sm:text-[29px] font-semibold tracking-[-0.025em] leading-[1.22] text-[#080d10]">
              <span className="h-7 w-1.5 shrink-0 rounded-full bg-[#ff7a00]" aria-hidden="true" />
              <span>{sec.title}</span>
            </h2>
            {sec.blocks.map((b, bi) => (
              <BlockRenderer key={bi} block={b} />
            ))}
          </section>
        );
      })}
    </div>
  );
}

export default RichContent;
