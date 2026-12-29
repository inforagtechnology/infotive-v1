import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from './api.js';

// Applies text edits saved in the admin, and shows the WhatsApp button.
export default function SiteExtras() {
  const { pathname } = useLocation();
  const [phone, setPhone] = useState('');
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    supabase?.from('settings').select('value').eq('key', 'whatsapp').maybeSingle()
      .then(({ data }) => setPhone((data?.value || '').replace(/\D/g, '')));
  }, []);

  useEffect(() => {
    if (!supabase || isAdmin) return;
    let observer;
    let alive = true;
    const tidy = (t) => t.replace(/\s+/g, ' ').trim();
    supabase.from('page_text').select('old_text,new_text').eq('path', pathname).then(({ data }) => {
      if (!alive || !data?.length) return;
      const map = new Map(data.map((r) => [tidy(r.old_text), r.new_text]));
      const apply = () => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const next = map.get(tidy(n.nodeValue));
          if (next !== undefined && next !== n.nodeValue) n.nodeValue = next;
        }
      };
      apply();
      observer = new MutationObserver(apply);
      observer.observe(document.body, { childList: true, subtree: true });
    });
    return () => { alive = false; observer?.disconnect(); };
  }, [pathname, isAdmin]);

  if (!phone || isAdmin) return null;
  return (
    <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"
      style={{ position: 'fixed', left: 20, bottom: 20, zIndex: 9999, background: '#25d366', color: '#04210f', padding: '12px 18px', borderRadius: 999, fontWeight: 700, textDecoration: 'none' }}>
      WhatsApp
    </a>
  );
}
