import { useEffect, useState } from 'react';
import { supabase } from './api.js';
import routes from './routes.js';

const values = (e) => { e.preventDefault(); return Object.fromEntries(new FormData(e.target)); };
const Field = ({ label, ...p }) => (
  <div className="adm-field"><label>{label}<input className="adm-input" {...p} /></label></div>
);

export default function AdminExtra({ tab, posts = [], notify, go }) {
  const [path, setPath] = useState('/');
  const [seo, setSeo] = useState(null);
  const [hook, setHook] = useState(null);
  const [texts, setTexts] = useState([]);
  const [log, setLog] = useState([]);
  const [phone, setPhone] = useState(null);
  const done = (error, text) => notify(error ? 'err' : 'ok', error ? error.message : text);

  useEffect(() => {
    if (tab !== 'seo') return;
    setSeo(null);
    supabase.from('page_seo').select('*').eq('path', path).maybeSingle()
      .then(({ data, error }) => (error ? done(error) : setSeo(data || {})));
  }, [tab, path]);

  useEffect(() => {
    if (tab !== 'alerts') return;
    supabase.from('settings').select('value').eq('key', 'webhook').maybeSingle()
      .then(({ data, error }) => (error ? done(error) : setHook(data?.value || '')));
  }, [tab]);

  const loadTexts = () => supabase.from('page_text').select('*').eq('path', path).order('id')
    .then(({ data, error }) => (error ? done(error) : setTexts(data)));
  useEffect(() => { if (tab === 'seo') loadTexts(); }, [tab, path]);
  useEffect(() => {
    if (tab !== 'alerts') return;
    supabase.from('activity').select('*').order('id', { ascending: false }).limit(30)
      .then(({ data, error }) => (error ? done(error) : setLog(data)));
    supabase.from('settings').select('value').eq('key', 'whatsapp').maybeSingle()
      .then(({ data }) => setPhone(data?.value || ''));
  }, [tab]);
  const addText = async (e) => {
    const v = values(e);
    const form = e.target;
    const { error } = await supabase.from('page_text').upsert({ path, ...v }, { onConflict: 'path,old_text' });
    done(error, 'Page text saved.');
    if (!error) { form.reset(); loadTexts(); }
  };
  const removeText = async (id) => {
    const { error } = await supabase.from('page_text').delete().eq('id', id);
    done(error, 'Original text restored.');
    loadTexts();
  };
  const savePhone = async (e) => {
    const { number } = values(e);
    const { error } = await supabase.from('settings').upsert({ key: 'whatsapp', value: number.trim() });
    done(error, 'WhatsApp number saved.');
  };

  const saveSeo = async (e) => {
    const v = values(e);
    const { error } = await supabase.from('page_seo').upsert({ path, ...v });
    done(error, 'Page SEO saved.');
  };
  const saveHook = async (e) => {
    const { url } = values(e);
    const { error } = await supabase.from('settings').upsert({ key: 'webhook', value: url.trim() });
    done(error, 'Alert link saved.');
  };
  const account = async (e) => {
    const { password, confirm } = values(e);
    if (password !== confirm) return notify('err', 'The passwords do not match.');
    const { error } = await supabase.auth.updateUser({ password });
    done(error, 'Password updated.');
  };
  const backup = async () => {
    const out = {};
    for (const table of ['posts', 'inquiries', 'page_seo', 'page_text']) {
      const { data, error } = await supabase.from(table).select('*');
      if (error) return done(error);
      out[table] = data;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
    a.download = 'site-backup.json';
    a.click();
  };

  if (tab === 'pages') return (
    <div className="adm-pages">
      {[...routes.map((r) => r[0]), '/blog'].map((r) => (
        <div key={r} className="adm-card">
          <small>URL: {r}</small>
          <h2>{r === '/' ? 'Home' : r.split('/').pop().replace(/-/g, ' ')}</h2>
          <button type="button" className="adm-btn" onClick={() => { setPath(r); go('seo'); }}>Edit text and SEO →</button>{' '}
          <a href={r} target="_blank" rel="noreferrer">Open page</a>
        </div>
      ))}
    </div>
  );

  if (tab === 'seo') {
    const issues = posts.map((p) => ({
      p,
      list: [p.title.length > 60 && 'title over 60 characters', !p.excerpt && 'no excerpt', !p.image && 'no cover image'].filter(Boolean),
    })).filter((x) => x.list.length);
    return (
      <>
        <div className="adm-card">
          <h2>Page title and description</h2>
          <select className="adm-select" value={path} onChange={(e) => setPath(e.target.value)}>
            {[...routes.map((r) => r[0]), '/blog'].map((r) => <option key={r}>{r}</option>)}
          </select>
          {seo && (
            <form key={path} onSubmit={saveSeo}>
              <Field label="Search title" name="title" defaultValue={seo.title} maxLength={70} />
              <Field label="Search description" name="description" defaultValue={seo.description} maxLength={170} />
              <button className="adm-btn adm-btn-primary">Save page SEO</button>
            </form>
          )}
        </div>
        <div className="adm-card">
          <h2>Edit page text</h2>
          <p>Copy one complete line or paragraph from the page, then type the replacement.</p>
          <form onSubmit={addText}>
            <Field label="Current text" name="old_text" required />
            <Field label="New text" name="new_text" required />
            <button className="adm-btn adm-btn-primary">Save text</button>
          </form>
          {texts.map((t) => (
            <div key={t.id} className="adm-stat-row">
              <span>{t.old_text} → <strong>{t.new_text}</strong></span>
              <button type="button" className="adm-btn" onClick={() => removeText(t.id)}>Restore</button>
            </div>
          ))}
        </div>
        <div className="adm-card">
          <h2>Blog posts to improve</h2>
          {!issues.length && <p>No issues found.</p>}
          {issues.map(({ p, list }) => <div key={p._id} className="adm-stat-row"><span>{p.title}</span><strong>{list.join(', ')}</strong></div>)}
        </div>
      </>
    );
  }

  if (tab === 'account') return (
    <>
      <form className="adm-card" onSubmit={account}>
        <h2>Change password</h2>
        <Field label="New password" name="password" type="password" minLength={6} required />
        <Field label="Confirm new password" name="confirm" type="password" minLength={6} required />
        <button className="adm-btn adm-btn-primary">Update password</button>
      </form>
    </>
  );

  if (tab === 'alerts') return (
    <>
      {hook !== null && (
        <form className="adm-card" onSubmit={saveHook}>
          <h2>Instant lead alerts</h2>
          <Field label="Slack, Discord or n8n webhook link" name="url" type="url" defaultValue={hook} />
          <button className="adm-btn adm-btn-primary">Save webhook</button>
        </form>
      )}
      <div className="adm-card">
        <h2>Site backup</h2>
        <button type="button" className="adm-btn" onClick={backup}>Download backup file</button>
      </div>
      {phone !== null && (
        <form className="adm-card" onSubmit={savePhone}>
          <h2>WhatsApp button</h2>
          <Field label="Number with country code (leave empty to hide)" name="number" defaultValue={phone} />
          <button className="adm-btn adm-btn-primary">Save number</button>
        </form>
      )}
      <div className="adm-card">
        <h2>Recent activity</h2>
        {!log.length && <p>No activity yet.</p>}
        {log.map((a) => <div key={a.id} className="adm-stat-row"><span>{a.actor}: {a.action} ({a.target})</span><strong>{new Date(a.created_at).toLocaleString()}</strong></div>)}
      </div>
    </>
  );
  return null;
}
