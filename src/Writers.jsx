import { useEffect, useState } from 'react';
import { supabase } from './api.js';

export default function Writers({ notify }) {
  const [list, setList] = useState([]);
  const [busy, setBusy] = useState(false);
  const load = () => supabase.from('admin_users').select('email,name,role').order('role')
    .then(({ data, error }) => (error ? notify('err', error.message) : setList(data)));
  useEffect(() => { load(); }, []);

  const call = async (body, ok) => {
    setBusy(true);
    const { data, error } = await supabase.functions.invoke('writers', { body });
    setBusy(false);
    const message = error?.message || data?.error;
    notify(message ? 'err' : 'ok', message || ok);
    load();
    return !message;
  };
  const create = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await call(Object.fromEntries(new FormData(form)), 'Writer account created.')) form.reset();
  };

  return (
    <div className="adm-card">
      <h2>Blog writers</h2>
      <p>Writers can add and edit blogs only.</p>
      <form onSubmit={create}>
        {[['name', 'Full name', 'text'], ['email', 'Email', 'email'], ['password', 'Password (min 6 characters)', 'password']].map(([name, label, type]) => (
          <div key={name} className="adm-field"><label>{label}<input className="adm-input" name={name} type={type} minLength={name === 'password' ? 6 : undefined} autoComplete="new-password" required /></label></div>
        ))}
        <button className="adm-btn adm-btn-primary" disabled={busy}>Create writer</button>
      </form>
      {list.map((u) => (
        <div key={u.email} className="adm-stat-row">
          <span>{u.name || u.email} ({u.role === 'editor' ? 'writer' : 'admin'}) {u.name && u.email}</span>
          {u.role === 'editor' && (
            <button type="button" className="adm-btn adm-btn-danger" disabled={busy}
              onClick={(e) => (e.target.dataset.sure ? call({ action: 'remove', email: u.email }, 'Writer removed.') : Object.assign(e.target, { textContent: 'Click again to remove' }).dataset.sure = '1')}>Remove</button>
          )}
        </div>
      ))}
    </div>
  );
}
