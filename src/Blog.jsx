import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Layers,
  ListTree,
  Mail,
  Pin,
  Search,
  Share2,
  Sparkles,
  User2,
  X,
} from 'lucide-react';
import { useFetch } from './api.js';
import SiteLayout from './components/SiteLayout.jsx';
import { RichContent } from './RichContent.jsx';
import {
  BRAND,
  categoryToSlug,
  computeReadTime,
  formatDate,
  getCategoryStyle,
  getCategoryUrl,
  getPostUrl,
  parseArticleContent,
  resolvePostCategory,
  slugToCategoryLabel,
} from './blogUtils.js';
import './blog-tailwind.css';

export { RichContent } from './RichContent.jsx';

const EASE = [0.22, 1, 0.36, 1];
const SPRING = { type: 'spring', stiffness: 350, damping: 30, mass: 0.8 };

const SOLUTIONS_LINKS = [
  { label: 'AI Automation & Agents', to: '/services-repo/development/ai_development' },
  { label: 'Web App Development', to: '/services-repo/development/web_development' },
  { label: 'UI/UX & Product Design', to: '/services-repo/design/web-design/index' },
  { label: 'Mobile App Development', to: '/services-repo/development/mobile_development' },
  { label: 'Rapid MVP Launch', to: '/services-repo/launch/rapid-mvp/rapid-mvp' },
  { label: 'Dedicated Engineering Team', to: '/services-repo/extend/dedicated_team' },
];

const DEFAULT_FILTER_CATEGORIES = [
  'AI Automation',
  'Development',
  'Design',
  'Strategy',
  'Analytics',
  'Business Intelligence',
  'News',
];

function PostCoverImage({ image, title, className = '' }) {
  if (image) {
    return (
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${className}`}
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(255,122,0,0.28),transparent_55%),linear-gradient(135deg,#101920,#080d10)] p-6">
      <img
        src="/infotive/infotive logo-white.png"
        alt={BRAND.fullName}
        loading="lazy"
        decoding="async"
        className="h-auto w-36 max-w-[60%] object-contain opacity-80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}

function FeaturedSpotlight({ post }) {
  const category = resolvePostCategory(post);
  const readTime = computeReadTime(post);
  const dateLabel = formatDate(post.createdAt);
  const url = getPostUrl(post);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={SPRING}
      className="mb-9"
    >
      <Link
        to={url}
        className="group relative grid overflow-hidden rounded-3xl border border-[#1d2730] bg-[#080d10] text-white shadow-[0_24px_60px_rgba(8,13,16,0.16)] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#ff7a00]/55 hover:shadow-[0_28px_70px_rgba(8,13,16,0.22)] lg:grid-cols-[1.12fr_1fr]"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff7a00]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Cover Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e151b] lg:aspect-auto lg:min-h-[320px]">
          <PostCoverImage image={post.image} title={post.title} />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d10]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#080d10]/55"
            aria-hidden="true"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#ff7a00] px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#080d10] shadow-[0_8px_20px_rgba(255,122,0,0.35)]">
            <Pin size={12} className="fill-current" />
            Featured
          </span>
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#080d10]/65 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
            <Clock size={12} className="text-[#ff9c42]" />
            {readTime} min read
          </span>
        </div>

        {/* Content */}
        <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2.5 text-[12.5px]">
              <span className="inline-flex items-center rounded-full border border-[#ff7a00]/40 bg-[#ff7a00]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff9c42]">
                {category}
              </span>
              {dateLabel && <span className="text-white/60">{dateLabel}</span>}
            </div>

            <h2 className="iv-text-balance mb-3.5 text-[25px] sm:text-[31px] font-semibold leading-[1.15] tracking-[-0.028em] text-white transition-colors duration-200 group-hover:text-[#ffaa5c]">
              {post.title}
            </h2>

            {post.excerpt && (
              <p className="iv-clamp-3 text-[15.5px] leading-[1.65] text-white/75">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="text-[13px] font-medium text-white/70">
              By <strong className="font-semibold text-white">{post.author || `${BRAND.name} Team`}</strong>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff7a00] px-5 py-2.5 text-[13.5px] font-semibold text-[#080d10] transition-colors duration-200 group-hover:bg-[#ff922e]">
              Read featured article
              <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ArticleCard({ post, index = 0 }) {
  const category = resolvePostCategory(post);
  const catStyle = getCategoryStyle(category);
  const readTime = computeReadTime(post);
  const dateLabel = formatDate(post.createdAt);
  const url = getPostUrl(post);
  const isFeatured = Boolean(post.featured);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: EASE, y: SPRING }}
      className="h-full"
    >
      <Link
        to={url}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-[0_2px_12px_rgba(8,13,16,0.035)] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#ff7a00]/55 hover:shadow-[0_24px_48px_rgba(8,13,16,0.1)] ${
          isFeatured ? 'border-[#ff7a00]/55 ring-1 ring-[#ff7a00]/20' : 'border-[#e6e8ec]'
        }`}
      >
        {/* Media */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1216] ring-1 ring-inset ring-black/5">
          <PostCoverImage image={post.image} title={post.title} />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080d10]/70 via-[#080d10]/20 to-transparent"
            aria-hidden="true"
          />
          {isFeatured && (
            <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#ff7a00] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#080d10] shadow-[0_6px_16px_rgba(255,122,0,0.32)]">
              <Pin size={11} className="fill-current" />
              Featured
            </span>
          )}
          <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#080d10]/60 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
            <Clock size={12} className="text-[#ff9c42]" />
            {readTime} min read
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{
                  backgroundColor: catStyle.bg,
                  color: catStyle.text,
                  borderColor: catStyle.border,
                }}
              >
                {category}
              </span>
              {dateLabel && (
                <span className="text-[12.5px] font-medium text-[#64707a]">{dateLabel}</span>
              )}
            </div>

            <h3 className="iv-clamp-2 iv-text-balance mb-2.5 text-[20px] font-semibold leading-[1.28] tracking-[-0.022em] text-[#080d10] transition-colors duration-200 group-hover:text-[#c25700]">
              {post.title}
            </h3>

            {post.excerpt && (
              <p className="iv-clamp-3 text-[14.5px] leading-[1.62] text-[#55606a]">
                {post.excerpt}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#eef0f2] pt-4">
            <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#080d10] transition-colors group-hover:text-[#c25700]">
              Read article
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e6ea] bg-[#f5f6f7] text-[#080d10] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#ff7a00] group-hover:bg-[#ff7a00] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(255,122,0,0.32)]">
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </span>
          </div>
        </div>

        {/* Bottom accent sweep bar */}
        <span
          className={`h-[3.5px] w-full origin-left bg-gradient-to-r from-[#ff7a00] to-[#ffaa5c] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFeatured ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#eceef0] bg-white">
      <div className="iv-skeleton aspect-[16/10] w-full" />
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="iv-skeleton h-5 w-24 rounded-full" />
            <div className="iv-skeleton h-4 w-20 rounded-full" />
          </div>
          <div className="iv-skeleton mb-2 h-5 w-full rounded-lg" />
          <div className="iv-skeleton mb-4 h-5 w-4/5 rounded-lg" />
          <div className="iv-skeleton mb-1.5 h-4 w-full rounded" />
          <div className="iv-skeleton mb-1.5 h-4 w-11/12 rounded" />
          <div className="iv-skeleton h-4 w-2/3 rounded" />
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-[#f0f1f3] pt-4">
          <div className="iv-skeleton h-4 w-24 rounded" />
          <div className="iv-skeleton h-8 w-8 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function LatestBlogsStrip() {
  const { data, loading } = useFetch('/posts?status=published&limit=3');
  if (loading || !data || data.length === 0) return null;

  return (
    <section className="iv-blog-root border-y border-[#e7e9ec] bg-[#f5f6f7] py-14 px-5 sm:px-8" aria-label="Latest published articles">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c25700]">
              <Sparkles size={13} /> Latest from our team
            </p>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#080d10]">
              Recently Published <span className="text-[#ff7a00]">Articles.</span>
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#080d10] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#ff7a00] hover:text-[#080d10]"
          >
            View all articles <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {data.map((p, i) => (
            <ArticleCard key={p._id} post={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── BLOG LISTING PAGE (/blog, /blogs, /blog/category/:category) ─── */
export function Blog() {
  const { category: categoryParam } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { data, error, loading } = useFetch('/posts?status=published');

  const categories = useMemo(() => {
    const dynamic = new Set();
    (data || []).forEach((p) => dynamic.add(resolvePostCategory(p)));
    const ordered = [];
    DEFAULT_FILTER_CATEGORIES.forEach((c) => {
      if (dynamic.has(c) || !data?.length) ordered.push(c);
    });
    dynamic.forEach((c) => {
      if (!ordered.includes(c)) ordered.push(c);
    });
    return ordered.length ? ordered : DEFAULT_FILTER_CATEGORIES;
  }, [data]);

  const activeCategory = categoryParam
    ? slugToCategoryLabel(categoryParam, categories)
    : 'All Articles';

  const activeSlug = categoryParam ? categoryToSlug(categoryParam) : 'all';

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeSlug]);

  useEffect(() => {
    document.title =
      activeCategory === 'All Articles'
        ? `The ${BRAND.name} Blog | ${BRAND.fullName}`
        : `${activeCategory} Articles | The ${BRAND.name} Blog`;
  }, [activeCategory]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data
      .filter((p) => {
        const cat = resolvePostCategory(p);
        const catOk = activeSlug === 'all' || categoryToSlug(cat) === activeSlug;
        if (!catOk) return false;
        if (!q) return true;
        return (
          (p.title || '').toLowerCase().includes(q) ||
          (p.excerpt || '').toLowerCase().includes(q) ||
          cat.toLowerCase().includes(q) ||
          (p.tags || []).some((t) => String(t).toLowerCase().includes(q))
        );
      })
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [data, activeSlug, query]);

  const spotlightPost =
    activeSlug === 'all' && !query.trim()
      ? filtered.find((p) => Boolean(p.featured)) || null
      : null;
  const gridPosts = spotlightPost
    ? filtered.filter((p) => p._id !== spotlightPost._id)
    : filtered;

  const handleCategoryClick = (cat) => {
    navigate(getCategoryUrl(cat));
  };

  return (
    <SiteLayout title={`The ${BRAND.name} Blog | ${BRAND.fullName}`}>
      <div className="iv-blog-root min-h-screen bg-[#f5f6f7]/60">
        {/* Compact Light Editorial Header */}
        <header className="iv-paper-grid border-b border-[#e5e8ec]">
          <div className="mx-auto max-w-7xl px-5 pt-10 pb-8 sm:px-8 lg:pt-12 lg:pb-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="max-w-2xl"
              >
                <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#ff7a00]/25 bg-white/90 px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#c25700] shadow-[0_2px_10px_rgba(255,122,0,0.08)]">
                  <Sparkles size={13} />
                  Editorial Journal
                </p>
                <h1 className="iv-text-balance text-[38px] sm:text-[50px] font-semibold leading-[1.05] tracking-[-0.036em] text-[#080d10]">
                  The <span className="text-[#ff7a00]">{BRAND.name}</span> Blog.
                </h1>
                <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.55] text-[#4d5862]">
                  Practical guides on AI automation, software engineering, and digital product design.
                </p>
              </motion.div>

              {/* Right-aligned pill search */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
                className="relative w-full lg:w-[350px]"
              >
                <Search
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64707a]"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, topics, tags…"
                  aria-label="Search blog articles"
                  className="w-full rounded-full border border-[#d8dde2] bg-white py-3.5 pl-11 pr-10 text-[14.5px] text-[#080d10] shadow-[0_4px_16px_rgba(8,13,16,0.04)] outline-none transition-all placeholder:text-[#7c8791] focus:border-[#ff7a00] focus:ring-4 focus:ring-[#ff7a00]/12"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#e5e7eb] text-[#080d10] transition-colors hover:bg-[#080d10] hover:text-white"
                  >
                    <X size={13} />
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </header>

        {/* Category Filter Bar + 3-Column Card Grid */}
        <main className="mx-auto max-w-7xl px-5 pt-7 pb-20 sm:px-8">
          <div className="iv-no-scrollbar mb-9 flex items-center justify-start gap-2 overflow-x-auto pb-1.5 md:flex-wrap md:justify-center">
            {['All Articles', ...categories].map((cat) => {
              const isAll = cat === 'All Articles';
              const isActive = isAll
                ? activeSlug === 'all'
                : categoryToSlug(cat) === activeSlug;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`relative shrink-0 cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'border-transparent text-[#080d10]'
                      : 'border-[#dfe3e7] bg-white text-[#374151] hover:border-[#080d10]/30 hover:text-[#080d10]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="iv-active-cat"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full bg-[#ff7a00] shadow-[0_6px_18px_rgba(255,122,0,0.28)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {loading && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          )}

          {error && (
            <div className="mx-auto max-w-xl rounded-3xl border border-[#e7e9ec] bg-white px-8 py-14 text-center shadow-sm">
              <h2 className="mb-2 text-[22px] font-semibold text-[#080d10]">
                Unable to load articles
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#55606a]">{error}</p>
            </div>
          )}

          {!loading && !error && data && data.length === 0 && (
            <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-[#cfd5db] bg-white px-8 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff3e8] text-[#c25700]">
                <BookOpen size={22} />
              </div>
              <h2 className="mb-2 text-[22px] font-semibold text-[#080d10]">
                No articles published yet
              </h2>
              <p className="mb-6 text-[15px] leading-[1.6] text-[#55606a]">
                Fresh engineering guides and AI insights from {BRAND.fullName} will appear here soon.
              </p>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-full bg-[#080d10] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#ff7a00] hover:text-[#080d10]"
              >
                Open Admin Dashboard <ArrowRight size={15} />
              </Link>
            </div>
          )}

          {!loading && !error && data && data.length > 0 && filtered.length === 0 && (
            <div className="mx-auto max-w-xl rounded-3xl border border-[#e7e9ec] bg-white px-8 py-14 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f6f7] text-[#080d10]">
                <Search size={22} />
              </div>
              <h2 className="mb-2 text-[22px] font-semibold text-[#080d10]">
                No matching articles
              </h2>
              <p className="mb-6 text-[15px] leading-[1.6] text-[#55606a]">
                We couldn&apos;t find any posts for{' '}
                {query ? (
                  <strong className="text-[#080d10]">&ldquo;{query}&rdquo;</strong>
                ) : (
                  <strong className="text-[#080d10]">{activeCategory}</strong>
                )}
                .
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="cursor-pointer rounded-full border border-[#dfe3e7] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#080d10] transition-colors hover:border-[#080d10]"
                  >
                    Clear search
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    navigate('/blog');
                  }}
                  className="cursor-pointer rounded-full bg-[#ff7a00] px-5 py-2.5 text-[14px] font-semibold text-[#080d10] transition-colors hover:bg-[#ff922e]"
                >
                  View all articles
                </button>
              </div>
            </div>
          )}

          {!loading && !error && spotlightPost && (
            <FeaturedSpotlight post={spotlightPost} />
          )}

          {!loading && !error && gridPosts.length > 0 && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post, idx) => (
                <ArticleCard key={post._id} post={post} index={idx} />
              ))}
            </div>
          )}
        </main>
      </div>
    </SiteLayout>
  );
}

/* ── SEO & JSON-LD Helper ─────────────────────────────────────────── */
function useArticleSeo(post, category, faqItems) {
  useEffect(() => {
    if (!post) return;
    const title = `${post.title} | ${BRAND.fullName}`;
    document.title = title;

    const description = post.excerpt || `${post.title} — insights from ${BRAND.fullName}.`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    const canonicalUrl = `${window.location.origin}${getPostUrl(post)}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const schemas = [];
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      image: post.image || undefined,
      datePublished: post.createdAt || undefined,
      dateModified: post.updatedAt || post.createdAt || undefined,
      articleSection: category,
      author: {
        '@type': 'Organization',
        name: post.author || BRAND.fullName,
      },
      publisher: {
        '@type': 'Organization',
        name: BRAND.fullName,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    });

    if (faqItems && faqItems.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.aBlocks
              .map((b) => (b.text ? b.text : (b.items || []).join(' ')))
              .join(' ')
              .replace(/[*_`]/g, '')
              .trim(),
          },
        })),
      });
    }

    const scriptId = 'iv-article-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [post, category, faqItems]);
}

/* ── Sticky Table of Contents with IntersectionObserver ──────────── */
function TableOfContents({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');

  useEffect(() => {
    if (!items.length) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-3xl border border-[#e6e8ec] bg-white p-5 shadow-[0_4px_18px_rgba(8,13,16,0.035)]"
    >
      <div className="mb-3.5 flex items-center gap-2 border-b border-[#eef0f2] pb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#080d10]">
        <ListTree size={15} className="text-[#ff7a00]" />
        On this page
      </div>
      <ul data-lenis-prevent className="space-y-1 p-0 list-none max-h-[340px] overflow-y-auto pr-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`w-full cursor-pointer rounded-xl border-0 px-3 py-2 text-left text-[13px] leading-[1.4] transition-all duration-200 ${
                  item.level === 3 ? 'pl-6 text-[12.5px]' : 'font-medium'
                } ${
                  isActive
                    ? 'bg-[#080d10] text-white shadow-[0_6px_16px_rgba(8,13,16,0.16)]'
                    : 'bg-transparent text-[#4b5563] hover:bg-[#f5f6f7] hover:text-[#080d10]'
                }`}
              >
                {item.text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ArticleSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="iv-skeleton mb-6 h-8 w-32 rounded-full" />
      <div className="iv-skeleton mb-3 h-11 w-4/5 rounded-xl" />
      <div className="iv-skeleton mb-8 h-11 w-2/3 rounded-xl" />
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="iv-skeleton mb-8 aspect-[16/9] w-full rounded-3xl" />
          <div className="iv-skeleton mb-4 h-24 w-full rounded-3xl" />
          <div className="iv-skeleton mb-3 h-4 w-full rounded" />
          <div className="iv-skeleton mb-3 h-4 w-11/12 rounded" />
          <div className="iv-skeleton h-4 w-4/5 rounded" />
        </div>
        <div className="space-y-6">
          <div className="iv-skeleton h-64 w-full rounded-3xl" />
          <div className="iv-skeleton h-52 w-full rounded-3xl" />
        </div>
      </div>
    </div>
  );
}

/* ── BLOG ARTICLE DETAIL PAGE (/blog/:category/:slug & /blog/:slug) ─ */
export function Post() {
  const { slug } = useParams();
  const { data: post, error, loading } = useFetch(`/posts/${slug}`);
  const { data: allPosts } = useFetch('/posts?status=published&limit=6');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [slug]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const parsed = useMemo(
    () => parseArticleContent(post?.content || ''),
    [post?.content]
  );

  const category = useMemo(() => (post ? resolvePostCategory(post) : ''), [post]);
  const catStyle = getCategoryStyle(category);
  const readTime = useMemo(() => (post ? computeReadTime(post) : 1), [post]);
  const formatLabel = readTime >= 7 || parsed.sectionCount >= 5 ? 'Deep-Dive Guide' : 'Practical Guide';

  useArticleSeo(post, category, parsed.faqItems);

  const related = useMemo(
    () => (allPosts || []).filter((p) => p.slug !== slug).slice(0, 3),
    [allPosts, slug]
  );

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore clipboard restrictions */
    }
  };

  return (
    <SiteLayout title={post?.title ? `${post.title} | ${BRAND.fullName}` : `Article | ${BRAND.fullName}`}>
      <div className="iv-blog-root min-h-screen bg-[#f5f6f7]/50">
        {/* Slim fixed reading progress bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-[10000] h-[3.5px] origin-left bg-[#ff7a00] will-change-transform"
          aria-hidden="true"
        />

        {loading && <ArticleSkeleton />}

        {error && (
          <main className="mx-auto max-w-xl px-5 py-24 text-center">
            <div className="rounded-3xl border border-[#e7e9ec] bg-white px-8 py-14 shadow-sm">
              <h1 className="mb-3 text-[28px] font-semibold tracking-[-0.02em] text-[#080d10]">
                Article not found
              </h1>
              <p className="mb-7 text-[15px] text-[#55606a]">{error}</p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff7a00] px-6 py-3 text-[14px] font-semibold text-[#080d10] transition-colors hover:bg-[#ff922e]"
              >
                <ArrowLeft size={16} /> Back to all articles
              </Link>
            </div>
          </main>
        )}

        {post && (
          <>
            {/* Clean Light Editorial Article Header */}
            <header className="iv-paper-grid border-b border-[#e5e8ec]">
              <div className="mx-auto max-w-7xl px-5 pt-8 pb-9 sm:px-8 lg:pt-10 lg:pb-11">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 rounded-full border border-[#dfe3e7] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#080d10] transition-colors hover:border-[#080d10]"
                  >
                    <ArrowLeft size={15} />
                    All articles
                  </Link>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#dfe3e7] bg-[#f5f6f7] px-4 py-2 text-[13.5px] font-semibold text-[#080d10] transition-all hover:border-[#ff7a00] hover:bg-[#fff3e8] hover:text-[#c25700]"
                  >
                    {copied ? (
                      <>
                        <Check size={15} className="text-[#15803d]" />
                        Link copied
                      </>
                    ) : (
                      <>
                        <Share2 size={15} />
                        Share article
                      </>
                    )}
                  </button>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="max-w-4xl"
                >
                  <Link
                    to={getCategoryUrl(category)}
                    className="mb-4 inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] transition-opacity hover:opacity-85"
                    style={{
                      backgroundColor: catStyle.bg,
                      color: catStyle.text,
                      borderColor: catStyle.border,
                    }}
                  >
                    {category}
                  </Link>

                  <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-semibold leading-[1.09] tracking-[-0.032em] text-[#080d10]">
                    {post.title}
                  </h1>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] text-[#55606a]">
                    <span className="inline-flex items-center gap-2 font-medium text-[#080d10]">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff3e8] text-[#c25700]">
                        <User2 size={14} />
                      </span>
                      {post.author || `${BRAND.name} Team`}
                    </span>
                    {post.createdAt && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={14} className="text-[#ff7a00]" />
                        {formatDate(post.createdAt)}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} className="text-[#ff7a00]" />
                      {readTime} min read
                    </span>
                  </div>
                </motion.div>
              </div>
            </header>

            {/* 2-Column Editorial Layout */}
            <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12">
                {/* LEFT MAIN COLUMN */}
                <article className="min-w-0">
                  {post.image && (
                    <div className="mb-8 aspect-[16/9] max-h-[500px] w-full overflow-hidden rounded-3xl border border-[#e7e9ec] bg-[#0c1216] shadow-[0_8px_30px_rgba(8,13,16,0.06)]">
                      <img
                        src={post.image}
                        alt={post.title}
                        decoding="async"
                        className="block h-full w-full object-cover"
                      />
                    </div>
                  )}

                  {/* Quick Summary & Key Takeaway */}
                  {post.excerpt && (
                    <div className="relative mb-7 overflow-hidden rounded-3xl border border-[#ff7a00]/25 bg-[#f5f6f7] p-6 sm:p-7">
                      <span className="absolute inset-y-0 left-0 w-1.5 bg-[#ff7a00]" aria-hidden="true" />
                      <p className="mb-2 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#c25700]">
                        <Sparkles size={13} />
                        Quick Summary &amp; Key Takeaway
                      </p>
                      <p className="text-[16.5px] leading-[1.68] text-[#1f2933]">
                        {post.excerpt}
                      </p>
                    </div>
                  )}

                  {/* 3-Card Article Snapshot Strip (NO word count!) */}
                  <div className="mb-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <div className="flex items-center gap-3.5 rounded-2xl border border-[#e6e8ec] bg-white px-4 py-4 transition-colors hover:border-[#ff7a00]/35">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff3e8] text-[#c25700]">
                        <Clock size={17} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64707a]">
                          Read Time
                        </p>
                        <p className="text-[16px] font-semibold text-[#080d10]">
                          {readTime} min read
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5 rounded-2xl border border-[#e6e8ec] bg-white px-4 py-4 transition-colors hover:border-[#ff7a00]/35">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f6f7] text-[#080d10]">
                        <BookOpen size={17} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64707a]">
                          Format
                        </p>
                        <p className="text-[16px] font-semibold text-[#080d10]">{formatLabel}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5 rounded-2xl border border-[#e6e8ec] bg-white px-4 py-4 transition-colors hover:border-[#ff7a00]/35">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f6f7] text-[#080d10]">
                        <Layers size={17} />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64707a]">
                          Sections
                        </p>
                        <p className="text-[16px] font-semibold text-[#080d10]">
                          {Math.max(1, parsed.sectionCount)} topics
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile collapsible Table of Contents */}
                  {parsed.toc.length > 0 && (
                    <details className="group mb-8 overflow-hidden rounded-2xl border border-[#e6e8ec] bg-white lg:hidden">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[14px] font-semibold text-[#080d10] [&::-webkit-details-marker]:hidden">
                        <span className="inline-flex items-center gap-2">
                          <ListTree size={15} className="text-[#ff7a00]" />
                          Table of contents ({parsed.toc.length})
                        </span>
                        <ChevronDown size={16} className="text-[#64707a] transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <ul className="space-y-1 border-t border-[#eef0f2] px-4 py-3 list-none">
                        {parsed.toc.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                              className={`w-full cursor-pointer rounded-lg border-0 bg-transparent px-2.5 py-1.5 text-left text-[13.5px] text-[#374151] hover:bg-[#f5f6f7] hover:text-[#080d10] ${
                                item.level === 3 ? 'pl-6 text-[13px]' : 'font-medium'
                              }`}
                            >
                              {item.text}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}

                  {/* Rich Article Body */}
                  <div className="rounded-3xl border border-[#e7e9ec] bg-white p-6 sm:p-9 lg:p-11 shadow-[0_2px_12px_rgba(8,13,16,0.03)]">
                    <RichContent parsed={parsed} />

                    {post.tags?.length > 0 && (
                      <div className="mt-10 flex flex-wrap gap-2 border-t border-[#eef0f2] pt-6">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#e5e7eb] bg-[#f5f6f7] px-3.5 py-1 text-[12.5px] font-medium text-[#374151]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* In-article Dark CTA Banner */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative mt-10 overflow-hidden rounded-3xl bg-[#080d10] p-7 sm:p-9 text-white shadow-[0_20px_50px_rgba(8,13,16,0.14)]"
                  >
                    <div
                      className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-[#ff7a00]/20 blur-3xl"
                      aria-hidden="true"
                    />
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="max-w-lg">
                        <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#ff9c42]">
                          Turn Ideas Into Product
                        </p>
                        <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white">
                          Ready to build something that scales?
                        </h3>
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-white/75">
                          Let our engineers and designers help you plan, prototype, and launch faster.
                        </p>
                      </div>
                      <Link
                        to={BRAND.contactPath}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#ff7a00] px-6 py-3 text-[14px] font-semibold text-[#080d10] transition-colors hover:bg-[#ff922e]"
                      >
                        Start a project <ArrowRight size={15} />
                      </Link>
                    </div>
                  </motion.div>

                  {/* Published By Editorial Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="mt-8 flex flex-col gap-5 rounded-3xl border border-[#e7e9ec] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#080d10] text-white font-bold text-[18px]">
                        <span className="text-[#ff7a00]">I</span>S
                      </div>
                      <div>
                        <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#c25700]">
                          Published by
                        </p>
                        <h4 className="mt-0.5 text-[18px] font-semibold text-[#080d10]">
                          {post.author || BRAND.fullName}
                        </h4>
                        <p className="mt-1 max-w-xl text-[14px] leading-[1.6] text-[#55606a]">
                          {BRAND.about}
                        </p>
                      </div>
                    </div>
                    <Link
                      to={BRAND.contactPath}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#080d10] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#080d10] transition-colors hover:bg-[#080d10] hover:text-white"
                    >
                      Work with us <ArrowUpRight size={15} />
                    </Link>
                  </motion.div>
                </article>

                {/* RIGHT STICKY SIDEBAR */}
                <aside className="space-y-6 lg:sticky lg:top-24">
                  <TableOfContents items={parsed.toc} />

                  {/* Growth Solutions Quick Links */}
                  <div className="rounded-3xl border border-[#e7e9ec] bg-white p-5 shadow-[0_2px_12px_rgba(8,13,16,0.03)]">
                    <p className="mb-3 border-b border-[#eef0f2] pb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#080d10]">
                      Solutions
                    </p>
                    <ul className="divide-y divide-[#f0f1f3] p-0 list-none">
                      {SOLUTIONS_LINKS.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#2e3840] transition-colors hover:text-[#c25700]"
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              size={14}
                              className="text-[#9aa5b1] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#ff7a00]"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Talk to an Expert Dark Card */}
                  <div className="relative overflow-hidden rounded-3xl bg-[#080d10] p-6 text-white shadow-[0_18px_40px_rgba(8,13,16,0.16)]">
                    <div
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ff7a00]/25 blur-2xl"
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff9c42]">
                        Talk to an Expert
                      </p>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                        Need help with your next build?
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.55] text-white/75">
                        Get a clear roadmap, timeline, and estimate from our senior team.
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="mt-4 flex items-center gap-2 text-[13px] font-medium text-white/85 transition-colors hover:text-[#ff9c42]"
                      >
                        <Mail size={14} className="text-[#ff9c42]" />
                        {BRAND.email}
                      </a>
                      <Link
                        to={BRAND.contactPath}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff7a00] px-5 py-3 text-[14px] font-semibold text-[#080d10] transition-colors hover:bg-[#ff922e]"
                      >
                        Book a free call <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </aside>
              </div>
            </main>

            {/* Continue Reading Section */}
            {related.length > 0 && (
              <section className="border-t border-[#e7e9ec] bg-white py-16">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#c25700]">
                        Keep Exploring
                      </p>
                      <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#080d10]">
                        Continue reading
                      </h2>
                    </div>
                    <Link
                      to="/blog"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#080d10] transition-colors hover:text-[#c25700]"
                    >
                      View all articles <ArrowRight size={15} />
                    </Link>
                  </div>
                  <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {related.map((p, i) => (
                      <ArticleCard key={p._id} post={p} index={i} />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Bottom Dark CTA Band */}
            <section className="bg-[#080d10] py-16 text-white">
              <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#ff9c42]">
                    {BRAND.fullName}
                  </p>
                  <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
                    Let&apos;s build your next digital breakthrough together.
                  </h2>
                </div>
                <Link
                  to={BRAND.contactPath}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ff7a00] px-7 py-3.5 text-[15px] font-semibold text-[#080d10] transition-colors hover:bg-[#ff922e]"
                >
                  Schedule a consultation <ArrowRight size={16} />
                </Link>
              </div>
            </section>
          </>
        )}
      </div>
    </SiteLayout>
  );
}
