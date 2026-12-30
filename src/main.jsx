import SiteExtras from './SiteExtras.jsx';
import { Suspense, lazy, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import routes from './routes.js';
import Footer from './components/Footer.jsx';
import { initWebVitals, trackPageView } from './analytics.js';
import { supabase } from './api.js';

const Blog = lazy(() => import('./Blog.jsx').then((m) => ({ default: m.Blog })));
const Post = lazy(() => import('./Blog.jsx').then((m) => ({ default: m.Post })));
const Admin = lazy(() => import('./Admin.jsx'));
function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080d10',
        color: '#fff',
        fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
        textAlign: 'center',
        padding: 24,
      }}
    >
      <p style={{ color: '#ff7a00', letterSpacing: 2, textTransform: 'uppercase', fontSize: 12, fontWeight: 600 }}>404</p>
      <h1 style={{ fontSize: 42, margin: '8px 0 14px', fontWeight: 500 }}>Page not found</h1>
      <Link
        to="/"
        style={{
          padding: '12px 22px',
          borderRadius: 12,
          background: '#ff7a00',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    let timer;
    let alive = true;
    supabase?.from('page_seo').select('*').eq('path', pathname).maybeSingle().then(({ data }) => {
      if (!alive || !data) return;
      timer = setTimeout(() => {
        if (data.title) document.title = data.title;
        if (!data.description) return;
        let tag = document.querySelector('meta[name="description"]');
        if (!tag) tag = document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }));
        tag.content = data.description;
      }, 800);
    });
    return () => { alive = false; clearTimeout(timer); };
  }, [pathname]);

  useEffect(() => {
    initWebVitals();
  }, []);

  return (
    <Suspense fallback={null}>
      <SiteExtras />
      <Routes>
        {routes.map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <Page key={path} />
                <Footer />
              </>
            }
          />
        ))}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/blog/category/:category" element={<Blog />} />
        <Route path="/blog/:category/:slug" element={<Post />} />
        <Route path="/blog/:slug" element={<Post />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
