import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, getToken, setToken as storeToken, supabase, useFetch } from './api.js';
import { RichContent } from './Blog.jsx';
import { getPostUrl } from './blogUtils.js';
import GlobalPresenceMap from './components/GlobalPresenceMap.jsx';
import { supabase as db } from './api.js';
import Writers from './Writers.jsx';
import AdminExtra from './AdminExtra.jsx';
import SiteLayout from './components/SiteLayout.jsx';
import './blog.css';
import './admin.css';

const CATEGORIES = [
  'AI Automation',
  'Development',
  'Design',
  'Web Design & Dev',
  'SEO',
  'Digital Marketing',
  'Strategy',
  'Analytics',
  'Business Intelligence',
  'News',
];
const RANGES = [7, 14, 30, 90];

function splitFaqsFromContent(raw = '') {
  const text = String(raw || '').replace(/\r\n/g, '\n');
  const headingMatch = text.match(/(?:^|\n)(##\s+(?:frequently asked questions|faqs?)\s*(?:\n|$))/i);
  if (!headingMatch || headingMatch.index === undefined) {
    return { bodyContent: text, faqs: [] };
  }
  const start = headingMatch.index;
  const afterHeading = text.slice(start + headingMatch[0].length);
  const nextH2 = afterHeading.search(/\n##\s+/);
  const faqBlock = nextH2 === -1 ? afterHeading : afterHeading.slice(0, nextH2);
  const restAfter = nextH2 === -1 ? '' : afterHeading.slice(nextH2);
  const bodyContent = `${text.slice(0, start).trimEnd()}${restAfter ? `\n\n${restAfter.trimStart()}` : ''}`.trim();

  const faqs = [];
  const parts = faqBlock.split(/\n?###\s+/).map((s) => s.trim()).filter(Boolean);
  parts.forEach((part) => {
    const nl = part.indexOf('\n');
    if (nl === -1) return;
    const q = part.slice(0, nl).replace(/\*\*/g, '').trim();
    const a = part.slice(nl + 1).trim();
    if (q || a) faqs.push({ q, a });
  });
  return { bodyContent, faqs };
}

function mergeFaqsIntoContent(bodyContent = '', faqs = []) {
  const cleanBody = String(bodyContent || '').trimEnd();
  const validFaqs = (faqs || []).filter((f) => f && f.q.trim() && f.a.trim());
  if (!validFaqs.length) return cleanBody;
  const faqMarkdown = [
    '## Frequently Asked Questions',
    ...validFaqs.map((f) => `### ${f.q.trim()}\n${f.a.trim()}`),
  ].join('\n\n');
  return cleanBody ? `${cleanBody}\n\n${faqMarkdown}` : faqMarkdown;
}

/* ── Minimal Crisp SVG Icons ──────────────────────────────────────── */
const Icon = ({ name, size = 17 }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'chart': return <svg {...props}><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>;
    case 'doc': return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8M16 17H8M10 9H8" /></svg>;
    case 'plus': return <svg {...props}><path d="M12 5v14M5 12h14" /></svg>;
    case 'mail': return <svg {...props}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
    case 'globe': return <svg {...props}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
    case 'eye': return <svg {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case 'users': return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'speed': return <svg {...props}><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>;
    case 'refresh': return <svg {...props}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg>;
    case 'logout': return <svg {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>;
    case 'external': return <svg {...props}><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>;
    case 'menu': return <svg {...props}><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>;
    case 'trash': return <svg {...props}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>;
    case 'edit': return <svg {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>;
    default: return null;
  }
};

function fmtUptime(sec = 0) {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${sec % 60}s`;
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function fmtDateTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

function toDateTimeLocal(iso) {
  const d = iso ? new Date(iso) : new Date(Date.now() + 3600 * 1000 * 24);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function vitalRating(name, val) {
  if (val === null || val === undefined) return { label: 'Waiting', cls: 'na' };
  if (name === 'lcp') return val <= 2500 ? { label: 'Good', cls: 'good' } : val <= 4000 ? { label: 'Needs Work', cls: 'warn' } : { label: 'Poor', cls: 'poor' };
  if (name === 'fcp') return val <= 1800 ? { label: 'Good', cls: 'good' } : val <= 3000 ? { label: 'Needs Work', cls: 'warn' } : { label: 'Poor', cls: 'poor' };
  if (name === 'cls') return val <= 0.1 ? { label: 'Good', cls: 'good' } : val <= 0.25 ? { label: 'Needs Work', cls: 'warn' } : { label: 'Poor', cls: 'poor' };
  if (name === 'ttfb') return val <= 800 ? { label: 'Good', cls: 'good' } : val <= 1800 ? { label: 'Needs Work', cls: 'warn' } : { label: 'Poor', cls: 'poor' };
  return { label: 'OK', cls: 'good' };
}

/* ── Interactive SVG Traffic Area Chart ───────────────────────────── */
function TrafficChart({ data = [] }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const W = 720;
  const H = 230;
  const padL = 38;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const maxVal = Math.max(4, ...data.map((d) => Math.max(d.views, d.visitors)));
  const xAt = (i) => padL + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2);
  const yAt = (v) => padT + innerH - (v / maxVal) * innerH;

  const lineViews = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(d.views).toFixed(1)}`).join(' ');
  const areaViews = data.length
    ? `${lineViews} L ${xAt(data.length - 1).toFixed(1)} ${(padT + innerH).toFixed(1)} L ${xAt(0).toFixed(1)} ${(padT + innerH).toFixed(1)} Z`
    : '';
  const lineVisitors = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(d.visitors).toFixed(1)}`).join(' ');

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    val: Math.round(maxVal * t),
    y: yAt(maxVal * t),
  }));
  const labelStep = Math.max(1, Math.ceil(data.length / 7));
  const hovered = hoverIdx !== null ? data[hoverIdx] : null;

  return (
    <div className="adm-chart-wrap" onMouseLeave={() => setHoverIdx(null)}>
      {hovered && (
        <div className="adm-chart-tip">
          <strong style={{ color: '#fff', display: 'block', marginBottom: 3 }}>{hovered.label}</strong>
          <div style={{ color: '#ff9c42' }}>Views: {hovered.views}</div>
          <div style={{ color: '#67d4ff' }}>Visitors: {hovered.visitors}</div>
        </div>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <linearGradient id="admViewsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7a00" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ff7a00" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={padL} x2={W - padR} y1={t.y} y2={t.y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <text x={padL - 8} y={t.y + 4} textAnchor="end" fontSize="11" fill="#7c8a96">
              {t.val}
            </text>
          </g>
        ))}
        {areaViews && <path d={areaViews} fill="url(#admViewsFill)" />}
        {lineViews && <path d={lineViews} fill="none" stroke="#ff7a00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
        {lineVisitors && <path d={lineVisitors} fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />}
        {data.map((d, i) => (
          <g key={d.date}>
            {(i % labelStep === 0 || i === data.length - 1) && (
              <text x={xAt(i)} y={H - 8} textAnchor="middle" fontSize="10.5" fill="#7c8a96">
                {d.label}
              </text>
            )}
            <rect
              x={xAt(i) - Math.max(8, innerW / Math.max(data.length, 1) / 2)}
              y={padT}
              width={Math.max(16, innerW / Math.max(data.length, 1))}
              height={innerH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
            />
          </g>
        ))}
        {hoverIdx !== null && data[hoverIdx] && (
          <g>
            <line x1={xAt(hoverIdx)} x2={xAt(hoverIdx)} y1={padT} y2={padT + innerH} stroke="rgba(255,122,0,0.45)" />
            <circle cx={xAt(hoverIdx)} cy={yAt(data[hoverIdx].views)} r="4.5" fill="#ff7a00" stroke="#fff" strokeWidth="1.5" />
            <circle cx={xAt(hoverIdx)} cy={yAt(data[hoverIdx].visitors)} r="4" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

/* ── Donut Chart for Device Breakdown ─────────────────────────────── */
function DeviceDonut({ devices = [] }) {
  const palette = { desktop: '#ff7a00', mobile: '#38bdf8', tablet: '#22c55e' };
  const total = devices.reduce((sum, d) => sum + d.count, 0);
  if (!total) return <div className="adm-empty">Visit pages on the live site to see device stats.</div>;

  const r = 46;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
      <svg width="128" height="128" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
        {devices.map((d) => {
          const frac = d.count / total;
          const dash = frac * c;
          const el = (
            <circle
              key={d.name}
              cx="64"
              cy="64"
              r={r}
              fill="none"
              stroke={palette[d.name] || '#a78bfa'}
              strokeWidth="14"
              strokeDasharray={`${dash} ${c - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 64 64)"
            />
          );
          offset += dash;
          return el;
        })}
        <text x="64" y="61" textAnchor="middle" fill="currentColor" fontSize="20" fontWeight="600">{total}</text>
        <text x="64" y="77" textAnchor="middle" fill="#8492a0" fontSize="10.5">VIEWS</text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, minWidth: 120 }}>
        {devices.map((d) => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, fontSize: 13 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textTransform: 'capitalize', color: '#dbe3ea' }}>
              <i style={{ width: 9, height: 9, borderRadius: 3, background: palette[d.name] || '#a78bfa', display: 'inline-block' }} />
              {d.name}
            </span>
            <strong style={{ color: '#9aa6b2' }}>{Math.round((d.count / total) * 100)}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Admin Component ─────────────────────────────────────────── */
const NAV = [
  ['Overview', [['overview', 'Dashboard', 'chart']]],
  ['Submissions', [['inquiries', 'Leads & Forms', 'mail']]],
  ['Website', [['pages', 'Manage Pages', 'globe'], ['blogs', 'Blogs', 'doc'], ['media', 'Media Library', 'eye']]],
  ['Analytics & SEO', [['analytics', 'Analytics', 'speed'], ['global', 'Global Reach', 'globe'], ['seo', 'SEO Console', 'chart']]],
  ['Administration', [['account', 'Users & Access', 'users'], ['alerts', 'Alerts & Backup', 'mail']]],
];

export default function Admin() {
  const [token, setAuthToken] = useState(getToken());
  const [adminUser, setAdminUser] = useState('Admin');
  useEffect(() => {
    db?.auth.getUser().then(async ({ data }) => {
      if (!data.user) return setRole(null);
      const res = await db.from('admin_users').select('role').eq('email', data.user.email).maybeSingle();
      const next = res.data?.role || 'editor';
      setRole(next);
      if (next === 'editor') setTab((t) => (t === 'overview' ? 'blogs' : t));
    });
  }, [adminUser, token]);
  const [tab, setTab] = useState('overview');
  const [days, setDays] = useState(30);
  const [role, setRole] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('adm-theme') || 'light');
  useEffect(() => { localStorage.setItem('adm-theme', theme); }, [theme]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [alert, setAlert] = useState(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [showPass, setShowPass] = useState(false);

  // Blog editor state
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '', category: 'Development',
    tags: '', author: 'Infotive Team', status: 'published', featured: false, imageUrl: '', scheduledAt: '',
  });
  const [faqs, setFaqs] = useState([]);
  const [inlineUploading, setInlineUploading] = useState(false);
  const inlineImgRef = useRef(null);
  const DRAFT_KEY = 'iv-admin-draft-v1';
  const [savedDraft, setSavedDraft] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [blogSearch, setBlogSearch] = useState('');
  const [blogFilter, setBlogFilter] = useState('all');
  const [blogCategory, setBlogCategory] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const contentRef = useRef(null);

  // Inquiry filter
  const [inqFilter, setInqFilter] = useState('all');
  const [leadSearch, setLeadSearch] = useState('');
  const [media, setMedia] = useState([]);

  const { data: overview, loading: ovLoading, reload: reloadOverview } = useFetch(`/admin/overview?days=${days}`, { skip: !token });
  const { data: posts, reload: reloadPosts } = useFetch('/posts', { skip: !token });
  const { data: inquiries, reload: reloadInquiries } = useFetch(`/admin/inquiries?status=${inqFilter}`, { skip: !token });

  useEffect(() => {
    document.title = 'Admin Dashboard | Infotive Solutions';
  }, []);

  useEffect(() => {
    if (!token) return;
    api('/auth/me')
      .then((res) => setAdminUser(res.user || 'Admin'))
      .catch((err) => {
        storeToken('');
        setAuthToken('');
        setAlert({
          type: 'err',
          text: err?.message || 'Unable to verify admin access. Please check Supabase admin_users permissions.',
        });
      });
  }, [token]);

  useEffect(() => {
    if (tab !== 'media' || !supabase) return;
    const bucket = supabase.storage.from('post-images');
    bucket.list('posts', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } }).then(({ data, error }) => {
      if (error) return setAlert({ type: 'err', text: error.message });
      setMedia((data || []).map((f) => ({ name: f.name, url: bucket.getPublicUrl(`posts/${f.name}`).data.publicUrl })));
    });
  }, [tab]);

  const leads = (inquiries || []).filter((i) => `${i.name} ${i.email} ${i.message}`.toLowerCase().includes(leadSearch.toLowerCase()));

  const exportCsv = () => {
    const cell = (v) => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const keys = ['name', 'email', 'budget', 'message', 'source', 'status', 'createdAt'];
    const csv = [keys, ...leads.map((l) => keys.map((k) => l[k]))].map((r) => r.map(cell).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'leads.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const showMsg = (type, text) => {
    setAlert({ type, text });
    if (type === 'ok') setTimeout(() => setAlert((cur) => (cur?.text === text ? null : cur)), 4000);
  };

  const logout = () => {
    supabase?.auth.signOut();
    storeToken('');
    setAuthToken('');
    setAlert(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginBusy(true);
    setAlert(null);
    const fd = new FormData(e.target);
    try {
      const res = await api('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: fd.get('user'), password: fd.get('password') }),
      });
      storeToken(res.token);
      setAdminUser(res.user || 'Admin');
      setAuthToken(res.token);
    } catch (err) {
      showMsg('err', err.message);
    } finally {
      setLoginBusy(false);
    }
  };

  const startNewPost = () => {
    setEditing(null);
    setForm({
      title: '', slug: '', excerpt: '', content: '', category: 'Development',
      tags: '', author: 'Infotive Team', status: 'published', featured: false, imageUrl: '', scheduledAt: '',
    });
    setFaqs([]);
    setImageFile(null);
    setImagePreview('');
    setRemoveImage(false);
    setTab('editor');
    setSidebarOpen(false);
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.form?.title || parsed?.form?.content || parsed?.faqs?.length) {
          setSavedDraft(parsed);
        }
      }
    } catch { /* ignore */ }
  };

  const startEditPost = (post) => {
    setSavedDraft(null);
    const { bodyContent, faqs: extractedFaqs } = splitFaqsFromContent(post.content || '');
    setEditing(post);
    setForm({
      title: post.title || '',
      slug: post.slug || '',
      excerpt: post.excerpt || '',
      content: bodyContent,
      category: post.category || 'Development',
      tags: (post.tags || []).join(', '),
      author: post.author || 'Infotive Team',
      status: post.isScheduled ? 'scheduled' : (post.status || 'published'),
      featured: Boolean(post.featured),
      imageUrl: post.image && /^https?:\/\//i.test(post.image) ? post.image : '',
      scheduledAt: post.isScheduled ? toDateTimeLocal(post.createdAt) : '',
    });
    setFaqs(extractedFaqs);
    setImageFile(null);
    setImagePreview(post.image || '');
    setRemoveImage(false);
    setTab('editor');
    setSidebarOpen(false);
  };

  const handleImagePick = (file) => {
    if (!file) return;
    setImageFile(file);
    setRemoveImage(false);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const insertMarkdown = (before, after = '') => {
    const el = contentRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = form.content.slice(start, end) || 'text';
    const next = form.content.slice(0, start) + before + selected + after + form.content.slice(end);
    setForm((f) => ({ ...f, content: next }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  const handleInlineImageUpload = async (file) => {
    if (!file || !supabase) return;
    setInlineUploading(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `posts/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from('post-images').upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) throw error;
      const publicUrl = supabase.storage.from('post-images').getPublicUrl(path).data.publicUrl;
      const alt = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'Article image';
      const snippet = `\n\n![${alt}](${publicUrl})\n\n`;
      const el = contentRef.current;
      const start = el ? el.selectionStart : form.content.length;
      const end = el ? el.selectionEnd : form.content.length;
      const next = form.content.slice(0, start) + snippet + form.content.slice(end);
      setForm((f) => ({ ...f, content: next }));
      showMsg('ok', 'Inline image uploaded & inserted!');
      setTimeout(() => {
        if (el) {
          el.focus();
          el.setSelectionRange(start + snippet.length, start + snippet.length);
        }
      }, 0);
    } catch (err) {
      showMsg('err', err?.message || 'Failed to upload inline image.');
    } finally {
      setInlineUploading(false);
      if (inlineImgRef.current) inlineImgRef.current.value = '';
    }
  };

  const moveFaq = (idx, dir) => {
    setFaqs((list) => {
      const nextIdx = idx + dir;
      if (nextIdx < 0 || nextIdx >= list.length) return list;
      const copy = [...list];
      [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
      return copy;
    });
  };

  useEffect(() => {
    if (tab !== 'editor' || editing) return;
    if (!form.title.trim() && !form.content.trim() && !faqs.length) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ form, faqs, savedAt: Date.now() }));
      } catch { /* ignore storage quota */ }
    }, 600);
    return () => clearTimeout(timer);
  }, [tab, editing, form, faqs]);

  const handleSavePost = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      return showMsg('err', 'Title and content are required.');
    }
    setSaving(true);
    try {
      const fd = new FormData();
      const finalContent = mergeFaqsIntoContent(form.content, faqs);
      const payload = { ...form, content: finalContent };
      Object.entries(payload).forEach(([k, v]) => fd.append(k, String(v)));
      if (form.status === 'published' && editing?.isScheduled) {
        fd.append('publishNow', 'true');
      }
      if (imageFile) fd.append('image', imageFile);
      if (removeImage) fd.append('removeImage', 'true');

      const saved = await api(editing ? `/posts/${editing._id}` : '/posts', {
        method: editing ? 'PUT' : 'POST',
        body: fd,
      });
      const verb = saved.isScheduled ? 'Scheduled' : editing ? 'Updated' : 'Published';
      showMsg('ok', `${verb} "${saved.title}"${saved.isScheduled ? ` for ${fmtDateTime(saved.createdAt)}` : ''}`);
      if (!editing) {
        try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
        setSavedDraft(null);
      }
      reloadPosts();
      reloadOverview();
      setEditing(saved);
      setTab('blogs');
    } catch (err) {
      if (err.status === 401) logout();
      else showMsg('err', err.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePostStatus = async (post) => {
    const nextStatus = post.status === 'draft' ? 'published' : 'draft';
    try {
      const fd = new FormData();
      fd.append('status', nextStatus);
      await api(`/posts/${post._id}`, { method: 'PUT', body: fd });
      showMsg('ok', `Post marked as ${nextStatus}.`);
      reloadPosts();
      reloadOverview();
    } catch (err) {
      showMsg('err', err.message);
    }
  };

  const confirmDeletePost = async () => {
    if (!deleteTarget) return;
    if (role !== 'admin') return showMsg('err', 'Only an admin can delete posts.');
    try {
      await api(`/posts/${deleteTarget._id}`, { method: 'DELETE' });
      showMsg('ok', `Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
      reloadPosts();
      reloadOverview();
    } catch (err) {
      showMsg('err', err.message);
    }
  };

  const updateInquiryStatus = async (id, status) => {
    try {
      await api(`/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      reloadInquiries();
      reloadOverview();
    } catch (err) {
      showMsg('err', err.message);
    }
  };

  const deleteInquiry = async (id) => {
    try {
      await api(`/admin/inquiries/${id}`, { method: 'DELETE' });
      showMsg('ok', 'Inquiry removed.');
      reloadInquiries();
      reloadOverview();
    } catch (err) {
      showMsg('err', err.message);
    }
  };

  const filteredPosts = useMemo(() => {
    const list = posts || [];
    const q = blogSearch.trim().toLowerCase();
    return list.filter((p) => {
      const displayStatus = p.isScheduled ? 'scheduled' : (p.status || 'published');
      if (blogFilter !== 'all' && displayStatus !== blogFilter) return false;
      if (blogCategory !== 'all' && (p.category || 'Development') !== blogCategory) return false;
      if (!q) return true;
      return (p.title || '').toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q);
    });
  }, [posts, blogSearch, blogFilter, blogCategory]);

  const wordCount = useMemo(() => form.content.trim().split(/\s+/).filter(Boolean).length, [form.content]);
  const estReadTime = Math.max(1, Math.ceil(wordCount / 200));

  /* ── Login Gate ─────────────────────────────────────────────────── */
  if (!token) {
    return (
      <SiteLayout title="Admin | Infotive Solutions">
      <div className="adm-login-wrap">
        <div className="adm-login-card">
          <img src="/infotive/infotive logo-white.png" alt="Infotive Solutions" className="adm-login-logo" />
          <h1>Admin Command Center</h1>
          <p className="sub">Monitor website performance, manage leads, and publish blogs.</p>
          {alert && <div className={`adm-alert ${alert.type}`}><span>{alert.text}</span></div>}
          <form onSubmit={handleLogin}>
            <div className="adm-field">
              <label htmlFor="adm-user">Username or Email</label>
              <input id="adm-user" name="user" className="adm-input" placeholder="Enter username or email" autoComplete="username" required />
            </div>
            <div className="adm-field">
              <label htmlFor="adm-pass">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="adm-pass"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  className="adm-input"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  style={{ paddingRight: 64 }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9aa6b2', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}
                >
                  {showPass ? 'HIDE' : 'SHOW'}
                </button>
              </div>
            </div>
            <button type="submit" className="adm-btn adm-btn-primary" style={{ width: '100%', padding: '12px 16px', marginTop: 6 }} disabled={loginBusy}>
              {loginBusy ? 'Signing in…' : 'Sign in to Dashboard'}
            </button>
          </form>
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <Link to="/" style={{ color: '#9aa6b2', fontSize: 13, textDecoration: 'none' }}>← Back to Infotive Solutions</Link>
          </div>
        </div>
      </div>
      </SiteLayout>
    );
  }

  const kpis = overview?.kpis || {};
  const vitals = overview?.vitals || {};
  const server = overview?.server || {};
  const maxPageViews = Math.max(1, ...(overview?.topPages || []).map((p) => p.views));
  const maxRef = Math.max(1, ...(overview?.referrers || []).map((r) => r.count));
  const maxBrowser = Math.max(1, ...(overview?.browsers || []).map((b) => b.count));

  const switchTab = (next) => {
    setTab(next);
    setSidebarOpen(false);
  };

  return (
    <div className={`adm-root adm-${theme}`}>
      {/* Sidebar */}
      <aside className={`adm-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <Link to="/" className="adm-sidebar-brand">
          <img src="/infotive/infotive logo-white.png" alt="Infotive Solutions" />
        </Link>

        {(role === 'admin' ? NAV : [
          ['Website', [['blogs', 'Blogs', 'doc']]],
          ['Account', [['account', 'My password', 'users']]],
        ]).map(([group, items]) => (
          <div key={group} className="adm-nav-group">
            <div className="adm-nav-group-label">{group}</div>
            {items.map(([id, label, icon]) => (
              <button key={id} type="button" className={`adm-nav-btn${tab === id ? ' is-active' : ''}`} onClick={() => switchTab(id)}>
                <Icon name={icon} /> {label}
                {id === 'inquiries' && kpis.newInquiries > 0 && <span className="adm-nav-badge">{kpis.newInquiries}</span>}
                {id === 'blogs' && <span className="adm-nav-count">{posts?.length || 0}</span>}
              </button>
            ))}
          </div>
        ))}

        <div className="adm-sidebar-foot">
          <div className="adm-user-pill">
            <div className="adm-avatar">{String(adminUser).slice(0, 1).toUpperCase()}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis' }}>{adminUser}</div>
              <div style={{ fontSize: 11.5, color: '#4ade80' }}>Administrator</div>
            </div>
          </div>
          <Link to="/blog" className="adm-nav-btn" target="_blank" rel="noreferrer">
            <Icon name="external" /> Live Blog
          </Link>
          <Link to="/" className="adm-nav-btn" target="_blank" rel="noreferrer">
            <Icon name="globe" /> Live Website
          </Link>
          <button className="adm-nav-btn" onClick={logout} style={{ color: '#fb7185' }}>
            <Icon name="logout" /> Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="adm-main">
        <header className="adm-topbar">
          <div className="adm-title-wrap">
            <button type="button" className="adm-menu-toggle" onClick={() => setSidebarOpen((o) => !o)}>
              <Icon name="menu" />
            </button>
            <div>
              <span className="adm-eyebrow">Admin panel</span>
              <h1>
                {tab === 'overview' && 'Dashboard'}
                {tab === 'analytics' && 'Analytics'}
                {tab === 'pages' && 'Manage Pages'}
                {tab === 'seo' && 'SEO Console'}
                {tab === 'account' && 'Users & Access'}
                {tab === 'alerts' && 'Alerts & Backup'}
                {tab === 'media' && 'Media Library'}
                {tab === 'blogs' && 'Blog Management'}
                {tab === 'editor' && (editing ? 'Edit Blog Post' : 'Create New Blog Post')}
                {tab === 'inquiries' && 'Leads & Forms'}
                {tab === 'global' && 'Global Client Presence'}
              </h1>
              <p>
                {tab === 'overview' && 'Executive overview of traffic, recent leads and blogs.'}
                {tab === 'analytics' && `Traffic, referrers and Core Web Vitals for the last ${days} days`}
                {tab === 'pages' && 'Choose a page to edit its search title and description'}
                {tab === 'blogs' && 'Publish, edit, and track engagement across your articles'}
                {tab === 'editor' && 'Rich Markdown editor with instant live preview'}
                {tab === 'inquiries' && 'Leads captured automatically from your website contact forms'}
                {tab === 'global' && 'Based in India, working with clients in ten countries'}
              </p>
            </div>
          </div>
          <div className="adm-actions">
            <button type="button" className="adm-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
            {tab === 'analytics' && (
              <div className="adm-range">
                {RANGES.map((d) => (
                  <button key={d} type="button" className={days === d ? 'is-active' : ''} onClick={() => setDays(d)}>
                    {d}D
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              className="adm-btn"
              onClick={() => {
                reloadOverview();
                reloadPosts();
                reloadInquiries();
              }}
            >
              <Icon name="refresh" size={15} /> Refresh
            </button>
            {tab !== 'editor' && (
              <button type="button" className="adm-btn adm-btn-primary" onClick={startNewPost}>
                <Icon name="plus" size={15} /> Add Blog
              </button>
            )}
          </div>
        </header>

        {alert && (
          <div className={`adm-alert ${alert.type}`}>
            <span>{alert.text}</span>
            <button type="button" onClick={() => setAlert(null)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 16 }}>×</button>
          </div>
        )}

        {/* ── TAB: OVERVIEW ─────────────────────────────────────────── */}
        {tab === 'overview' && (
          <>
            <div className="adm-card adm-strip">
              <span><b>{kpis.uniqueVisitors ?? 0}</b> visitors</span>
              <span><b>{kpis.periodViews ?? 0}</b> views</span>
              <span><b>{kpis.sessions ?? 0}</b> sessions</span>
              <div className="adm-range">
                {RANGES.map((d) => (
                  <button key={d} type="button" className={days === d ? 'is-active' : ''} onClick={() => setDays(d)}>{d}d</button>
                ))}
              </div>
              <button type="button" className="adm-btn" onClick={() => switchTab('analytics')}>Full analytics →</button>
            </div>
            {kpis.newInquiries > 0 && (
              <div className="adm-banner">
                <span><b>{kpis.newInquiries}</b> new form submissions are waiting on a reply.</span>
                <button type="button" className="adm-btn adm-btn-primary" onClick={() => switchTab('inquiries')}>Review leads →</button>
              </div>
            )}
            <div className="adm-kpi-grid adm-kpi-four">
              {[
                [`Page views (${days}d)`, kpis.periodViews, `${kpis.uniqueVisitors ?? 0} unique visitors`],
                ['New form leads', kpis.newInquiries, `${kpis.totalInquiries ?? 0} total`],
                ['Blog reads', kpis.blogViews, 'Across all posts'],
                ['Published blogs', kpis.publishedPosts, `${kpis.draftPosts ?? 0} drafts`],
              ].map(([label, value, sub]) => (
                <div key={label} className="adm-kpi">
                  <span className="adm-kpi-label">{label}</span>
                  <div className="adm-kpi-value">{ovLoading ? '—' : value ?? 0}</div>
                  <div className="adm-kpi-sub">{sub}</div>
                </div>
              ))}
            </div>
            <div className="adm-grid-2">
              <div className="adm-card">
                <div className="adm-card-head"><h2>Website traffic (last {days} days)</h2></div>
                <TrafficChart data={overview?.timeline || []} />
              </div>
              <div className="adm-card adm-shortcuts">
                <h2>Quick shortcuts</h2>
                <button type="button" onClick={startNewPost}><b>Write and publish a blog</b>Open the editor</button>
                <button type="button" onClick={() => switchTab('pages')}><b>Manage pages and SEO</b>Search titles and descriptions</button>
                <button type="button" onClick={() => switchTab('inquiries')}><b>Leads and forms</b>Search, reply and export</button>
                <button type="button" onClick={() => switchTab('media')}><b>Media library</b>Copy image links</button>
              </div>
            </div>
          </>
        )}

        {tab === 'analytics' && (
          <>
            <div className="adm-kpi-grid">
              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Page Views</span>
                  <div className="adm-kpi-icon"><Icon name="eye" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{ovLoading ? '—' : kpis.periodViews ?? 0}</div>
                <div className="adm-kpi-sub">
                  <span className={`adm-trend ${(kpis.viewsTrend ?? 0) >= 0 ? 'up' : 'down'}`}>
                    {(kpis.viewsTrend ?? 0) >= 0 ? '+' : ''}{kpis.viewsTrend ?? 0}%
                  </span>
                  <span>vs prev {days}d</span>
                </div>
              </div>

              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Unique Visitors</span>
                  <div className="adm-kpi-icon cyan"><Icon name="users" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{ovLoading ? '—' : kpis.uniqueVisitors ?? 0}</div>
                <div className="adm-kpi-sub">
                  <span className={`adm-trend ${(kpis.visitorsTrend ?? 0) >= 0 ? 'up' : 'down'}`}>
                    {(kpis.visitorsTrend ?? 0) >= 0 ? '+' : ''}{kpis.visitorsTrend ?? 0}%
                  </span>
                  <span>{kpis.sessions ?? 0} sessions</span>
                </div>
              </div>

              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Published Blogs</span>
                  <div className="adm-kpi-icon"><Icon name="doc" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{ovLoading ? '—' : kpis.publishedPosts ?? 0}</div>
                <div className="adm-kpi-sub"><span>{kpis.draftPosts ?? 0} drafts saved</span></div>
              </div>

              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Blog Views</span>
                  <div className="adm-kpi-icon cyan"><Icon name="chart" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{ovLoading ? '—' : kpis.blogViews ?? 0}</div>
                <div className="adm-kpi-sub"><span>Across all posts</span></div>
              </div>

              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Project Leads</span>
                  <div className="adm-kpi-icon green"><Icon name="mail" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{ovLoading ? '—' : kpis.totalInquiries ?? 0}</div>
                <div className="adm-kpi-sub"><span style={{ color: '#ff9c42' }}>{kpis.newInquiries ?? 0} new</span></div>
              </div>

              <div className="adm-kpi">
                <div className="adm-kpi-top">
                  <span className="adm-kpi-label">Avg Load Time</span>
                  <div className="adm-kpi-icon green"><Icon name="speed" size={16} /></div>
                </div>
                <div className="adm-kpi-value">{vitals.loadTime != null ? `${(vitals.loadTime / 1000).toFixed(2)}s` : '—'}</div>
                <div className="adm-kpi-sub"><span>{vitals.samples ?? 0} vital samples</span></div>
              </div>
            </div>

            <div className="adm-grid-2">
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Traffic Trend</h2>
                  <div className="adm-chart-legend">
                    <span><i style={{ background: '#ff7a00' }} />Page Views</span>
                    <span><i style={{ background: '#38bdf8' }} />Visitors</span>
                  </div>
                </div>
                <TrafficChart data={overview?.timeline || []} />
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Core Web Vitals</h2>
                  <span>{vitals.samples || 0} samples</span>
                </div>
                <div className="adm-vitals-grid">
                  {[
                    { key: 'lcp', label: 'LCP', val: vitals.lcp, unit: 'ms', hint: 'Largest Paint' },
                    { key: 'fcp', label: 'FCP', val: vitals.fcp, unit: 'ms', hint: 'First Paint' },
                    { key: 'cls', label: 'CLS', val: vitals.cls, unit: '', hint: 'Layout Shift' },
                    { key: 'ttfb', label: 'TTFB', val: vitals.ttfb, unit: 'ms', hint: 'Server Byte' },
                  ].map((m) => {
                    const rate = vitalRating(m.key, m.val);
                    return (
                      <div key={m.key} className="adm-vital-box">
                        <div className="adm-vital-head">
                          <span>{m.label}</span>
                          <span className={`adm-vital-badge ${rate.cls}`}>{rate.label}</span>
                        </div>
                        <div className="adm-vital-num">{m.val !== null && m.val !== undefined ? `${m.val}${m.unit}` : '—'}</div>
                        <div style={{ fontSize: 11, color: '#7c8a96', marginTop: 4 }}>{m.hint}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="adm-stat-row" style={{ marginTop: 12 }}>
                  <span>Avg DOM Ready</span>
                  <strong>{vitals.domLoad != null ? `${vitals.domLoad} ms` : '—'}</strong>
                </div>
              </div>
            </div>

            <div className="adm-grid-3">
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Top Pages</h2>
                  <span>Last {days}d</span>
                </div>
                {overview?.topPages?.length ? (
                  <div className="adm-bar-list">
                    {overview.topPages.map((p) => (
                      <div key={p.path}>
                        <div className="adm-bar-item-top">
                          <span className="adm-bar-name" title={p.path}>{p.path}</span>
                          <span className="adm-bar-val">{p.views} views</span>
                        </div>
                        <div className="adm-bar-track">
                          <div className="adm-bar-fill" style={{ width: `${Math.max(4, (p.views / maxPageViews) * 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="adm-empty">No page views recorded yet. Browse the website to populate live stats.</div>
                )}
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Devices</h2>
                  <span>Share</span>
                </div>
                <DeviceDonut devices={overview?.devices || []} />
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Supabase Status</h2>
                  <span>{server.nodeVersion || ''}</span>
                </div>
                <div className="adm-stat-rows">
                  <div className="adm-stat-row">
                    <span>Service Status</span>
                    <strong><i className="adm-pulse-dot" />{server.status === 'healthy' ? 'Online' : 'Degraded'}</strong>
                  </div>
                  <div className="adm-stat-row">
                    <span>Database (Postgres)</span>
                    <strong style={{ color: server.db === 'connected' ? '#4ade80' : '#fb7185', textTransform: 'capitalize' }}>{server.db || '—'}</strong>
                  </div>
                  <div className="adm-stat-row">
                    <span>API Avg Latency</span>
                    <strong>{server.avgLatencyMs ?? 0} ms</strong>
                  </div>
                  <div className="adm-stat-row">
                    <span>Memory (RSS / Heap)</span>
                    <strong>{server.memoryMb ?? 0} / {server.heapMb ?? 0} MB</strong>
                  </div>
                  <div className="adm-stat-row">
                    <span>Requests / Error Rate</span>
                    <strong>{server.totalRequests ?? 0} • {server.errorRate ?? 0}%</strong>
                  </div>
                  <div className="adm-stat-row">
                    <span>Uptime</span>
                    <strong>{fmtUptime(server.uptimeSec || 0)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="adm-grid-equal">
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Traffic Sources &amp; Browsers</h2>
                  <span>Referrers</span>
                </div>
                <div className="adm-row-2">
                  <div>
                    <div style={{ fontSize: 12, color: '#8492a0', marginBottom: 10 }}>TOP REFERRERS</div>
                    {overview?.referrers?.length ? (
                      <div className="adm-bar-list">
                        {overview.referrers.map((r) => (
                          <div key={r.name}>
                            <div className="adm-bar-item-top">
                              <span className="adm-bar-name">{r.name}</span>
                              <span className="adm-bar-val">{r.count}</span>
                            </div>
                            <div className="adm-bar-track">
                              <div className="adm-bar-fill" style={{ width: `${Math.max(5, (r.count / maxRef) * 100)}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="adm-empty" style={{ padding: 14 }}>No data yet</div>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: '#8492a0', marginBottom: 10 }}>BROWSERS</div>
                    {overview?.browsers?.length ? (
                      <div className="adm-bar-list">
                        {overview.browsers.map((b) => (
                          <div key={b.name}>
                            <div className="adm-bar-item-top">
                              <span className="adm-bar-name">{b.name}</span>
                              <span className="adm-bar-val">{b.count}</span>
                            </div>
                            <div className="adm-bar-track">
                              <div className="adm-bar-fill cyan" style={{ width: `${Math.max(5, (b.count / maxBrowser) * 100)}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="adm-empty" style={{ padding: 14 }}>No data yet</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Top Blog Articles</h2>
                  <button type="button" className="adm-btn adm-btn-sm" onClick={() => switchTab('blogs')}>Manage</button>
                </div>
                {overview?.topPosts?.length ? (
                  <div className="adm-stat-rows">
                    {overview.topPosts.map((p) => (
                      <div key={p._id} className="adm-stat-row">
                        <Link to={getPostUrl(p)} target="_blank" rel="noreferrer" className="adm-top-post-link" style={{ textDecoration: 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '68%', fontWeight: 500 }}>
                          {p.title}
                        </Link>
                        <strong style={{ color: '#ff9c42' }}>{p.views || 0} views</strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="adm-empty">
                    No published blogs yet.{' '}
                    <button type="button" onClick={startNewPost} style={{ background: 'none', border: 'none', color: '#ff7a00', cursor: 'pointer', fontWeight: 600 }}>Write your first post →</button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── TAB: GLOBAL REACH ─────────────────────────────────────── */}
        {tab === 'global' && (
          <div className="adm-card">
            <GlobalPresenceMap compact showHeader />
          </div>
        )}

        <AdminExtra tab={tab} posts={posts || []} notify={showMsg} go={switchTab} />
        {tab === 'account' && role === 'admin' && <Writers notify={showMsg} />}

        {tab === 'media' && (
          <div className="adm-card adm-media">
            {media.length === 0 && <div className="adm-empty">Upload a blog cover image and it appears here.</div>}
            {media.map((m) => (
              <button key={m.name} type="button" title="Copy image link" onClick={() => navigator.clipboard.writeText(m.url).then(() => showMsg('ok', 'Image link copied.'))}>
                <img src={m.url} alt={m.name} loading="lazy" />
              </button>
            ))}
          </div>
        )}

        {tab === 'blogs' && (
          <div className="adm-kpi-grid">
            {[['Total blogs', posts?.length || 0], ['Published', (posts || []).filter((p) => p.status !== 'draft').length], ['Drafts', (posts || []).filter((p) => p.status === 'draft').length], ['Blog reads', (posts || []).reduce((n, p) => n + (p.views || 0), 0)]].map(([l, v]) => (
              <div key={l} className="adm-kpi"><span className="adm-kpi-label">{l}</span><div className="adm-kpi-value">{v}</div></div>
            ))}
          </div>
        )}

        {/* ── TAB: BLOGS LIST ───────────────────────────────────────── */}
        {tab === 'blogs' && (
          <div className="adm-card">
            <div className="adm-card-head" style={{ flexWrap: 'wrap', gap: 10 }}>
              <div className="adm-range">
                {['all', 'published', 'scheduled', 'draft'].map((st) => (
                  <button key={st} type="button" className={blogFilter === st ? 'is-active' : ''} onClick={() => setBlogFilter(st)} style={{ textTransform: 'capitalize' }}>
                    {st}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  className="adm-select"
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  aria-label="Filter blogs by category"
                  style={{ width: 'auto', minWidth: 160, padding: '8px 12px' }}
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input
                  type="search"
                  className="adm-input"
                  placeholder="Search blogs..."
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                  style={{ maxWidth: 240, padding: '8px 12px' }}
                />
              </div>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="adm-empty">
                <p>No blog posts found.</p>
                <button type="button" className="adm-btn adm-btn-primary" onClick={startNewPost}>
                  <Icon name="plus" size={15} /> Create First Blog Post
                </button>
              </div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Article</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Views</th>
                      <th>Created</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPosts.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="adm-post-cell">
                            {p.image ? (
                              <img src={p.image} alt="" className="adm-thumb" />
                            ) : (
                              <div className="adm-thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff7a00', fontSize: 11, fontWeight: 700 }}>IV</div>
                            )}
                            <div style={{ minWidth: 0 }}>
                              <div className="adm-row-title" style={{ fontWeight: 500 }}>
                                {p.title}{' '}
                                {p.featured && <span style={{ color: '#ff9c42', fontSize: 11, marginLeft: 4 }}>★ Featured</span>}
                              </div>
                              <div style={{ fontSize: 12, color: '#8492a0' }}>{p.author || 'Infotive Team'} • {p.readTime || 1} min read</div>
                            </div>
                          </div>
                        </td>
                        <td className="adm-row-muted">{p.category || 'Development'}</td>
                        <td>
                          <button
                            type="button"
                            className={`adm-status-pill ${p.isScheduled ? 'scheduled' : (p.status || 'published')}`}
                            style={p.isScheduled ? { background: 'rgba(255,122,0,0.16)', color: '#ff9c42', borderColor: 'rgba(255,122,0,0.35)' } : undefined}
                            onClick={() => togglePostStatus(p)}
                            title={p.isScheduled ? `Scheduled for ${fmtDateTime(p.createdAt)} — click to move to draft` : 'Click to toggle status'}
                          >
                            {p.isScheduled ? 'Scheduled' : (p.status || 'published')}
                          </button>
                        </td>
                        <td style={{ color: '#ff9c42', fontWeight: 600 }}>{p.views || 0}</td>
                        <td style={{ color: '#9aa6b2', whiteSpace: 'nowrap' }}>{p.isScheduled ? fmtDateTime(p.createdAt) : fmtDate(p.createdAt)}</td>
                        <td>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                            <Link to={getPostUrl(p)} target="_blank" rel="noreferrer" className="adm-btn adm-btn-sm" title="View live">
                              <Icon name="external" size={14} />
                            </Link>
                            <button type="button" className="adm-btn adm-btn-sm" onClick={() => startEditPost(p)} title="Edit">
                              <Icon name="edit" size={14} />
                            </button>
                            <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={() => setDeleteTarget(p)} title="Delete">
                              <Icon name="trash" size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── TAB: EDITOR ───────────────────────────────────────────── */}
        {tab === 'editor' && (
          <form onSubmit={handleSavePost} className="adm-editor-layout">
            <div className="adm-card">
              {!editing && savedDraft && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    flexWrap: 'wrap',
                    padding: '10px 14px',
                    marginBottom: 14,
                    borderRadius: 12,
                    border: '1px solid rgba(255,122,0,0.35)',
                    background: 'rgba(255,122,0,0.08)',
                    fontSize: 13,
                  }}
                >
                  <span>Unsaved draft found{savedDraft.form?.title ? `: "${savedDraft.form.title}"` : ''}.</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="adm-btn adm-btn-sm adm-btn-primary"
                      onClick={() => {
                        setForm((f) => ({ ...f, ...(savedDraft.form || {}) }));
                        setFaqs(Array.isArray(savedDraft.faqs) ? savedDraft.faqs : []);
                        setSavedDraft(null);
                      }}
                    >
                      Restore
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn-sm"
                      onClick={() => {
                        try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
                        setSavedDraft(null);
                      }}
                    >
                      Discard
                    </button>
                  </div>
                </div>
              )}
              <div className="adm-field">
                <label>Blog Title *</label>
                <input
                  className="adm-input"
                  placeholder="e.g. How We Ship Scalable SaaS MVPs in 6 Weeks"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>

              <div className="adm-row-2">
                <div className="adm-field">
                  <label>Category</label>
                  <select className="adm-select" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="adm-field">
                  <label>Author</label>
                  <input className="adm-input" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))} />
                </div>
              </div>

              <div className="adm-row-2">
                <div className="adm-field">
                  <label>Custom Slug (optional)</label>
                  <input className="adm-input" placeholder="auto-generated-from-title" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} />
                </div>
                <div className="adm-field">
                  <label>Tags (comma-separated)</label>
                  <input className="adm-input" placeholder="ui-ux, react, saas" value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} />
                </div>
              </div>

              <div className="adm-field">
                <label>Excerpt / Summary</label>
                <input
                  className="adm-input"
                  placeholder="Short description shown on blog cards..."
                  value={form.excerpt}
                  onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                />
              </div>

              <div className="adm-field">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <label style={{ margin: 0 }}>Content (Markdown supported) *</label>
                  <span style={{ fontSize: 12, color: '#8492a0' }}>{wordCount} words • ~{estReadTime} min read</span>
                </div>
                <div className="adm-toolbar">
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('## ', '\n')}>H2</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('### ', '\n')}>H3</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('**', '**')}>Bold</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('*', '*')}>Italic</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('> ', '\n')}>Quote</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('- ', '\n')}>List</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('```\n', '\n```')}>Code</button>
                  <button type="button" className="adm-tool-btn" onClick={() => insertMarkdown('[Link text](https://', ')')}>Link</button>
                  <button
                    type="button"
                    className="adm-tool-btn"
                    disabled={inlineUploading}
                    onClick={() => inlineImgRef.current?.click()}
                    title="Upload & insert an inline image"
                  >
                    {inlineUploading ? 'Uploading…' : 'Image'}
                  </button>
                  <input
                    ref={inlineImgRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    style={{ display: 'none' }}
                    onChange={(e) => handleInlineImageUpload(e.target.files?.[0])}
                  />
                </div>
                <textarea
                  ref={contentRef}
                  className="adm-textarea"
                  placeholder="Write your article here... Use ## for headings, **bold**, - lists, > quotes, and ``` code blocks."
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  required
                />
              </div>

              {/* ── FAQ Builder ── */}
              <div className="adm-field" style={{ border: '1px solid rgba(255,122,0,0.22)', borderRadius: 14, padding: 14, background: 'rgba(255,122,0,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: faqs.length ? 12 : 4, flexWrap: 'wrap' }}>
                  <div>
                    <label style={{ margin: 0, display: 'block' }}>FAQs — Frequently Asked Questions</label>
                    <span style={{ fontSize: 12, color: '#8492a0' }}>
                      Blog page par collapsible accordion + Google FAQPage SEO schema ban jayega.
                    </span>
                  </div>
                  <button
                    type="button"
                    className="iv-btn-ghost"
                    style={{ padding: '7px 13px', fontSize: 13 }}
                    onClick={() => setFaqs((list) => [...list, { q: '', a: '' }])}
                  >
                    <Icon name="plus" size={14} /> Add FAQ
                  </button>
                </div>

                {faqs.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'grid',
                      gap: 8,
                      padding: 12,
                      borderRadius: 12,
                      border: '1px solid rgba(148,163,184,0.22)',
                      marginBottom: idx === faqs.length - 1 ? 0 : 10,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#ff7a00' }}>FAQ #{idx + 1}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveFaq(idx, -1)}
                          aria-label={`Move FAQ ${idx + 1} up`}
                          title="Move up"
                          style={{
                            border: '1px solid rgba(148,163,184,0.3)',
                            background: 'transparent',
                            color: idx === 0 ? '#64748b' : 'inherit',
                            padding: '3px 8px',
                            borderRadius: 7,
                            fontSize: 12,
                            cursor: idx === 0 ? 'not-allowed' : 'pointer',
                            opacity: idx === 0 ? 0.5 : 1,
                          }}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={idx === faqs.length - 1}
                          onClick={() => moveFaq(idx, 1)}
                          aria-label={`Move FAQ ${idx + 1} down`}
                          title="Move down"
                          style={{
                            border: '1px solid rgba(148,163,184,0.3)',
                            background: 'transparent',
                            color: idx === faqs.length - 1 ? '#64748b' : 'inherit',
                            padding: '3px 8px',
                            borderRadius: 7,
                            fontSize: 12,
                            cursor: idx === faqs.length - 1 ? 'not-allowed' : 'pointer',
                            opacity: idx === faqs.length - 1 ? 0.5 : 1,
                          }}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => setFaqs((list) => list.filter((_, i) => i !== idx))}
                          aria-label={`Remove FAQ ${idx + 1}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            border: 'none',
                            background: 'rgba(244,63,94,0.12)',
                            color: '#f43f5e',
                            padding: '4px 9px',
                            borderRadius: 8,
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <Icon name="trash" size={13} /> Remove
                        </button>
                      </div>
                    </div>
                    <input
                      className="adm-input"
                      placeholder="Question (e.g., How much does custom AI automation cost?)"
                      value={item.q}
                      onChange={(e) =>
                        setFaqs((list) => list.map((it, i) => (i === idx ? { ...it, q: e.target.value } : it)))
                      }
                    />
                    <textarea
                      className="adm-textarea"
                      style={{ minHeight: 74 }}
                      placeholder="Answer..."
                      value={item.a}
                      onChange={(e) =>
                        setFaqs((list) => list.map((it, i) => (i === idx ? { ...it, a: e.target.value } : it)))
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="adm-row-2">
                <div className="adm-field">
                  <label>Status</label>
                  <select
                    className="adm-select"
                    value={form.status}
                    onChange={(e) => {
                      const next = e.target.value;
                      setForm((f) => ({
                        ...f,
                        status: next,
                        scheduledAt: next === 'scheduled' && !f.scheduledAt ? toDateTimeLocal() : f.scheduledAt,
                      }));
                    }}
                  >
                    <option value="published">Published (Live now)</option>
                    <option value="scheduled">Scheduled (Publish later)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
                <div className="adm-field" style={{ justifyContent: 'flex-end' }}>
                  <label className="adm-feature-toggle" style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer', padding: '11px 12px', borderRadius: 11 }}>
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                      style={{ accentColor: '#ff7a00', width: 16, height: 16 }}
                    />
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>Pin as Featured Blog</span>
                  </label>
                </div>
              </div>

              {form.status === 'scheduled' && (
                <div className="adm-field" style={{ border: '1px solid rgba(255,122,0,0.3)', borderRadius: 12, padding: 12, background: 'rgba(255,122,0,0.06)' }}>
                  <label style={{ color: '#ff9c42' }}>Publish Date &amp; Time *</label>
                  <input
                    type="datetime-local"
                    className="adm-input"
                    min={toDateTimeLocal(new Date(Date.now() + 60 * 1000).toISOString())}
                    value={form.scheduledAt}
                    onChange={(e) => setForm((f) => ({ ...f, scheduledAt: e.target.value }))}
                    required
                  />
                  <span style={{ fontSize: 12, color: '#8492a0', marginTop: 4, display: 'block' }}>
                    Yeh blog set kiye gaye time se pehle public site par nahi dikhega, aur time aate hi automatically live ho jayega.
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
                  {saving
                    ? 'Saving…'
                    : form.status === 'scheduled'
                      ? (editing ? 'Update Schedule' : 'Schedule Blog Post')
                      : editing
                        ? 'Update Blog Post'
                        : 'Publish Blog Post'}
                </button>
                <button type="button" className="adm-btn" onClick={() => switchTab('blogs')}>Cancel</button>
              </div>
            </div>

            {/* Right Column: Cover + Live Preview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Cover Image</h2>
                  {imagePreview && (
                    <button
                      type="button"
                      className="adm-btn adm-btn-danger adm-btn-sm"
                      onClick={() => { setImageFile(null); setImagePreview(''); setRemoveImage(true); setForm((f) => ({ ...f, imageUrl: '' })); }}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label className="adm-dropzone">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    style={{ display: 'none' }}
                    onChange={(e) => handleImagePick(e.target.files?.[0])}
                  />
                  {imagePreview ? (
                    <img src={imagePreview} alt="Cover preview" />
                  ) : (
                    <div style={{ padding: '18px 8px' }}>
                      <div style={{ color: '#ff9c42', fontWeight: 600, marginBottom: 4 }}>Click to upload cover image</div>
                      <div style={{ fontSize: 12, color: '#8492a0' }}>JPG, PNG, WEBP, GIF • max 5 MB</div>
                    </div>
                  )}
                </label>
                <div className="adm-field" style={{ marginTop: 12, marginBottom: 0 }}>
                  <label>Or paste external image URL</label>
                  <input
                    className="adm-input"
                    placeholder="https://..."
                    value={form.imageUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((f) => ({ ...f, imageUrl: val }));
                      if (val.trim()) {
                        setImageFile(null);
                        setImagePreview(val.trim());
                        setRemoveImage(false);
                      }
                    }}
                  />
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Live Preview</h2>
                  <span className="iv-cat-badge">{form.category}</span>
                </div>
                <div
                  className="adm-preview-box iv-blog-root"
                  style={{
                    background: '#ffffff',
                    color: '#080d10',
                    borderRadius: 16,
                    border: '1px solid #e6e8ec',
                    padding: 22,
                  }}
                >
                  <h2 style={{ margin: '0 0 8px', fontSize: 24, lineHeight: 1.2, color: '#080d10' }}>
                    {form.title || 'Your blog headline appears here'}
                  </h2>
                  <div style={{ fontSize: 12.5, color: '#55606a', marginBottom: 16 }}>
                    By {form.author || 'Infotive Team'} • ~{estReadTime} min read
                  </div>
                  {imagePreview && <img src={imagePreview} alt="" style={{ width: '100%', maxHeight: 190, objectFit: 'cover', borderRadius: 12, marginBottom: 16 }} />}
                  {form.content || faqs.some((f) => f.q.trim() && f.a.trim()) ? (
                    <RichContent content={mergeFaqsIntoContent(form.content, faqs)} />
                  ) : (
                    <p style={{ color: '#64707a', fontSize: 14 }}>Start typing in the editor to see your formatted article live.</p>
                  )}
                </div>
              </div>
            </div>
          </form>
        )}

        {/* ── TAB: INQUIRIES ────────────────────────────────────────── */}
        {tab === 'inquiries' && (
          <div className="adm-card">
            <div className="adm-card-head">
              <h2>Contact Form Submissions</h2>
              <div className="adm-range">
                {['all', 'new', 'contacted', 'closed'].map((s) => (
                  <button key={s} type="button" className={inqFilter === s ? 'is-active' : ''} onClick={() => setInqFilter(s)} style={{ textTransform: 'capitalize' }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              <input type="search" className="adm-input" placeholder="Search leads by name, email or message" value={leadSearch} onChange={(e) => setLeadSearch(e.target.value)} />
              <button type="button" className="adm-btn" onClick={exportCsv}>Export CSV</button>
            </div>
            {!leads.length ? (
              <div className="adm-empty">No inquiries yet. Submissions from your website contact forms automatically appear here.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Budget</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((inq) => (
                      <tr key={inq._id}>
                        <td>
                          <div className="adm-row-title" style={{ fontWeight: 600 }}>{inq.name}</div>
                          <a href={`mailto:${inq.email}`} style={{ fontSize: 12.5, color: '#ff9c42', textDecoration: 'none' }}>{inq.email}</a>
                        </td>
                        <td className="adm-row-muted" style={{ whiteSpace: 'nowrap' }}>{inq.budget || '—'}</td>
                        <td className="adm-row-muted" style={{ maxWidth: 320, fontSize: 13 }}>{inq.message || '—'}</td>
                        <td>
                          <select
                            className="adm-select"
                            value={inq.status}
                            onChange={(e) => updateInquiryStatus(inq._id, e.target.value)}
                            style={{ padding: '5px 8px', fontSize: 12.5, minWidth: 112 }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td style={{ whiteSpace: 'nowrap', color: '#9aa6b2' }}>{fmtDate(inq.createdAt)}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={() => deleteInquiry(inq._id)}>
                            <Icon name="trash" size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="adm-modal-backdrop" onClick={() => setDeleteTarget(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Blog Post?</h3>
            <p>
              Are you sure you want to permanently delete <strong style={{ color: '#fff' }}>"{deleteTarget.title}"</strong>? This cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="adm-btn" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button type="button" className="adm-btn adm-btn-danger" onClick={confirmDeletePost}>Delete Forever</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
