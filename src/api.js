import { useEffect, useState, useCallback } from 'react';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

function configurationError() {
  const error = new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.');
  error.status = 503;
  return error;
}

function normalizePost(post) {
  if (!post) return post;
  const createdMs = post.created_at ? new Date(post.created_at).getTime() : 0;
  const isScheduled = post.status === 'published' && Number.isFinite(createdMs) && createdMs > Date.now();
  return {
    ...post,
    _id: post.id,
    createdAt: post.created_at,
    updatedAt: post.updated_at,
    isScheduled,
    readTime: Math.max(1, Math.ceil(String(post.content || '').split(/\s+/).length / 200)),
  };
}

function normalizePosts(rows) {
  return (rows || []).map(normalizePost);
}

function throwSupabaseError(error) {
  if (!error) return;
  const err = new Error(error.message || 'Request failed');
  err.status = error.status || error.code || 400;
  throw err;
}

export function getToken() {
  try {
    return sessionStorage.getItem('supabase-admin') || '';
  } catch {
    return '';
  }
}

export function setToken(token) {
  try {
    if (token) sessionStorage.setItem('supabase-admin', '1');
    else sessionStorage.removeItem('supabase-admin');
  } catch {
    /* ignore storage restrictions */
  }
}

function queryParam(url, name) {
  const query = url.includes('?') ? url.split('?')[1] : '';
  return new URLSearchParams(query).get(name);
}

async function uploadPostImage(formData) {
  const file = formData.get('image');
  if (!(file instanceof File)) return null;
  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const path = `posts/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from('post-images').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throwSupabaseError(error);
  return supabase.storage.from('post-images').getPublicUrl(path).data.publicUrl;
}

async function savePost(url, options, editing) {
  if (!supabase) throw configurationError();
  const formData = options.body instanceof FormData ? options.body : new FormData();
  const title = String(formData.get('title') || '').trim();
  const content = String(formData.get('content') || '').trim(); if (editing && !title && formData.get('status')) {
    const result = await supabase
      .from('posts')
      .update({ status: String(formData.get('status')) })
      .eq('id', url.split('/').pop())
      .select()
      .single();
    throwSupabaseError(result.error);
    return normalizePost(result.data);
  }

  if (!title || !content) {
    const error = new Error('Title and content are required');
    error.status = 400;
    throw error;
  }

  let slug = String(formData.get('slug') || '').trim();
  if (!slug) slug = title;
  slug = slug.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'post';

  let image = String(formData.get('imageUrl') || '').trim();
  if (formData.get('removeImage') === 'true') image = '';
  const uploaded = await uploadPostImage(formData);
  if (uploaded) image = uploaded;

  const rawStatus = String(formData.get('status') || 'published');
  const rawScheduledAt = String(formData.get('scheduledAt') || '').trim();
  const nowIso = new Date().toISOString();

  let dbStatus = rawStatus === 'scheduled' ? 'published' : rawStatus;
  let scheduledCreatedAt = null;
  if (rawStatus === 'scheduled') {
    const parsed = rawScheduledAt ? new Date(rawScheduledAt) : null;
    if (!parsed || Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now()) {
      const error = new Error('Please choose a future date and time to schedule this post.');
      error.status = 400;
      throw error;
    }
    scheduledCreatedAt = parsed.toISOString();
    dbStatus = 'published';
  }

  const fields = {
    title,
    slug,
    excerpt: String(formData.get('excerpt') || '').trim(),
    content,
    image,
    category: String(formData.get('category') || 'Development'),
    tags: String(formData.get('tags') || '').split(',').map((tag) => tag.trim()).filter(Boolean),
    author: String(formData.get('author') || 'Infotive Team'),
    status: dbStatus,
    featured: String(formData.get('featured')) === 'true',
    updated_at: nowIso,
  };
  if (scheduledCreatedAt) {
    fields.created_at = scheduledCreatedAt;
  } else if (rawStatus === 'published' && formData.get('publishNow') === 'true') {
    fields.created_at = nowIso;
  }

  let result;
  if (editing) {
    result = await supabase.from('posts').update(fields).eq('id', url.split('/').pop()).select().single();
  } else {
    result = await supabase.from('posts').insert(fields).select().single();
  }
  throwSupabaseError(result.error);
  return normalizePost(result.data);
}

export async function submitInquiry(payload) {
  if (!supabase) throw configurationError();
  const { error } = await supabase.from('inquiries').insert({
    name: String(payload.name || '').trim(),
    email: String(payload.email || '').trim(),
    budget: String(payload.budget || 'Not Selected').trim(),
    message: String(payload.message || '').trim(),
    source: String(payload.source || '/').slice(0, 200),
  });
  throwSupabaseError(error);
  return { ok: true };
}

const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY;

export async function sendInquiryEmail(payload) {
  if (!web3formsKey) {
    throw new Error('VITE_WEB3FORMS_KEY is not configured in .env.');
  }
  const formData = new FormData();
  formData.append('access_key', web3formsKey);
  formData.append('subject', `New Project Inquiry from ${payload.name || 'Website Visitor'}`);
  formData.append('from_name', 'Infotive Solutions Website');
  formData.append('name', String(payload.name || '').trim());
  formData.append('email', String(payload.email || '').trim());
  formData.append('replyto', String(payload.email || '').trim());
  formData.append('budget', String(payload.budget || 'Not Selected').trim());
  formData.append('message', String(payload.message || '').trim());
  formData.append('page', String(payload.source || '/').slice(0, 200));
  if (payload.file instanceof File) {
    formData.append('attachment_name', payload.file.name);
    formData.append('attachment', payload.file);
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to send inquiry email.');
  }
  return data;
}

if (typeof window !== 'undefined') {
  window.submitInquiry = submitInquiry;
  window.sendInquiryEmail = sendInquiryEmail;
}

export async function api(url, options = {}) {
  if (!supabase) throw configurationError();

  if (url === '/login' && options.method === 'POST') {
    const body = JSON.parse(options.body || '{}');
    const { data, error } = await supabase.auth.signInWithPassword({
      email: body.user,
      password: body.password,
    });
    throwSupabaseError(error);
    return { token: data.session?.access_token || 'supabase', user: data.user?.email || body.user };
  }

  if (url === '/auth/me') {
    const { data, error } = await supabase.auth.getUser();
    throwSupabaseError(error); const email = data.user?.email || '';
    if (!email) {
      const err = new Error('Authentication required');
      err.status = 401;
      throw err;
    }
    const { data: admin, error: adminError } = await supabase
      .from('admin_users')
      .select('email')
      .eq('email', email)
      .maybeSingle();
    throwSupabaseError(adminError);
    if (!admin) {
      await supabase.auth.signOut();
      const err = new Error('This account is not authorized as an admin');
      err.status = 403;
      throw err;
    }
    return { user: email };

  }

  if (url.startsWith('/posts')) {
    const parts = url.split('?')[0].split('/').filter(Boolean);
    if (parts.length === 1 && (!options.method || options.method === 'GET')) {
      const status = queryParam(url, 'status');
      const category = queryParam(url, 'category');
      const limit = Math.min(Math.max(Number(queryParam(url, 'limit')) || 100, 1), 200);
      let query = supabase.from('posts').select('*');
      if (status === 'published') {
        query = query.eq('status', 'published').lte('created_at', new Date().toISOString());
      } else if (status === 'draft') {
        query = query.eq('status', 'draft');
      }
            if (category && category !== 'All') query = query.eq('category', category);
      const { data, error } = await query.order('featured', { ascending: false }).order('created_at', { ascending: false }).limit(limit);
      throwSupabaseError(error);
      return normalizePosts(data);
    }
    if (parts.length === 2 && (!options.method || options.method === 'GET')) {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', parts[1])
        .neq('status', 'draft')
        .lte('created_at', new Date().toISOString())
        .maybeSingle();
      throwSupabaseError(error);
      if (!data) {
        const err = new Error('Post not found');
        err.status = 404;
        throw err;
      }
      await supabase.rpc('increment_post_views', { p_post_id: data.id });
      return normalizePost(data);
    }
    if (parts.length === 2 && options.method === 'DELETE') {
      const { error } = await supabase.from('posts').delete().eq('id', parts[1]);
      throwSupabaseError(error);
      return { ok: true };
    }
    if (options.method === 'PUT') return savePost(url, options, true);
    if (options.method === 'POST') return savePost(url, options, false);
  }

  if (url === '/inquiries' && options.method === 'POST') {
    return submitInquiry(JSON.parse(options.body || '{}'));
  }

  if (url.startsWith('/admin/inquiries')) {
    const idMatch = url.match(/^\/admin\/inquiries\/([^/?]+)/);
    if (options.method === 'PATCH' && idMatch) {
      const body = JSON.parse(options.body || '{}');
      const { data, error } = await supabase.from('inquiries').update({ status: body.status }).eq('id', idMatch[1]).select().single();
      throwSupabaseError(error);
      return { ...data, _id: data.id };
    }
    if (options.method === 'DELETE' && idMatch) {
      const { error } = await supabase.from('inquiries').delete().eq('id', idMatch[1]);
      throwSupabaseError(error);
      return { ok: true };
    }
    const status = queryParam(url, 'status');
    let query = supabase.from('inquiries').select('*').order('created_at', { ascending: false }).limit(200);
    if (status && status !== 'all') query = query.eq('status', status);
    const { data, error } = await query;
    throwSupabaseError(error);
    return (data || []).map((row) => ({ ...row, _id: row.id, createdAt: row.created_at }));
  }

  if (url.startsWith('/admin/overview')) {
    const days = Math.min(Math.max(Number(queryParam(url, 'days')) || 30, 1), 90);
    const { data, error } = await supabase.rpc('get_admin_overview', { p_days: days });
    throwSupabaseError(error);
    return { ...data, timeline: (data.timeline || []).map((d) => ({ ...d, label: d.date.slice(5) })) };
  }

  const error = new Error(`Unsupported Supabase API route: ${url}`);
  error.status = 404;
  throw error;
}

// export function useFetch(url, { skip = false } = {}) {
//   const [state, setState] = useState({ data: undefined, error: undefined, loading: !skip });
//   const [tick, setTick] = useState(0);
//   const reload = useCallback(() => setTick((value) => value + 1), []);

//   useEffect(() => {
//     if (skip || !url) {
//       setState({ data: undefined, error: undefined, loading: false });
//       return;
//     }
//     let alive = true;
//     setState((previous) => ({ ...previous, loading: true, error: undefined }));
//     api(url).then((data) => {
//       if (alive) setState({ data, error: undefined, loading: false });
//     }).catch((error) => {
//       if (alive) setState({ data: undefined, error: error.message, loading: false });
//     });
//   })
// }

export function useFetch(url, { skip = false } = {}) {
  const [state, setState] = useState({ data: undefined, error: undefined, loading: !skip });
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    if (skip || !url) {
      setState({ data: undefined, error: undefined, loading: false });
      return;
    }
    let alive = true;
    setState((previous) => ({ ...previous, loading: true, error: undefined }));
    api(url)
      .then((data) => {
        if (alive) setState({ data, error: undefined, loading: false });
      })
      .catch((error) => {
        if (alive) setState({ data: undefined, error: error.message, loading: false });
      });
    return () => { alive = false; };
  }, [url, skip, tick]);

  return { ...state, reload };
}