import SiteExtras from './SiteExtras.jsx';
import { Suspense, lazy, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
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
  const lenisRef = useRef(null);
  const isAdmin = pathname.startsWith('/admin');

  // Smooth inertia scrolling (Lenis) across public site pages
  useEffect(() => {
    if (isAdmin) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Coalesce GSAP ScrollTrigger updates to once per animation frame (zero layout thrash)
    let stTicking = false;
    const onLenisScroll = () => {
      if (stTicking) return;
      stTicking = true;
      requestAnimationFrame(() => {
        stTicking = false;
        window.ScrollTrigger?.update?.();
      });
    };
    lenis.on('scroll', onLenisScroll);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Refresh ScrollTrigger & Lenis after initial images/fonts settle
    const refreshTimer = setTimeout(() => {
      lenis.resize();
      window.ScrollTrigger?.refresh?.();
    }, 600);

    const onWindowLoad = () => {
      lenis.resize();
      window.ScrollTrigger?.refresh?.();
    };
    window.addEventListener('load', onWindowLoad);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('load', onWindowLoad);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [isAdmin]);

  // Reset scroll cleanly to top on every route change & refresh ScrollTrigger/Lenis
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const refresh = setTimeout(() => {
      lenisRef.current?.resize();
      window.ScrollTrigger?.refresh?.();
    }, 350);
    trackPageView(pathname);
    return () => clearTimeout(refresh);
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
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
