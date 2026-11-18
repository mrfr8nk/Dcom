import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, LogOut, Trash2, Upload, Pencil, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { ArcText } from '@/components/arc-text';
import { MediaImage } from '@/components/media-image';
import { ListLoading, SiteLoading } from '@/components/site-loading';
import { MarkdownContent } from '@/components/markdown-content';
import { ReadingTime } from '@/components/reading-meta';
import { articleDetails } from '@/lib/article';

type Tables = Database['public']['Tables'];
type Design = Tables['designs']['Row'];
type Post = Tables['posts']['Row'];
type Project = Tables['projects']['Row'];
type Skill = Tables['skills']['Row'];

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => ({ meta: [
    { title: 'Admin — Darrell Mucheri' },
    { name: 'description', content: 'Manage the Darrell Mucheri portfolio content.' },
    { property: 'og:title', content: 'Admin — Darrell Mucheri' },
    { property: 'og:description', content: 'Portfolio content manager.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: AdminPage,
});

const tabs = ['CV', 'Designs', 'Blog', 'Projects', 'Skills'] as const;

async function uploadFile(file: File, folder: string) {
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
  const path = `${folder}/${Date.now()}-${safe}`;
  const { error } = await supabase.storage.from('media').upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return `/media/${path}`;
}

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [tab, setTab] = useState<(typeof tabs)[number]>('CV');

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      setEmail(data.user?.email ?? '');
      if (!data.user) return setIsAdmin(false);
      const { data: ok } = await supabase.rpc('has_role', { _user_id: data.user.id, _role: 'admin' });
      setIsAdmin(!!ok);
    })();
  }, []);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: '/auth', replace: true });
  }

  if (isAdmin === null) return <SiteLoading view="admin" />;
  if (!isAdmin) return <main className="admin-page shell"><h1>No access</h1><p className="text-muted-foreground">{email} isn’t the site admin.</p><Button variant="glass" onClick={signOut}>Sign out</Button></main>;

  return <main className="admin-page shell">
    <header className="admin-head">
      <div><div className="eyebrow">ADMIN</div><h1 className="text-load">Your <ArcText>portfolio</ArcText></h1><p className="text-muted-foreground">Signed in as {email}</p></div>
      <div className="admin-head-actions"><Button asChild variant="glass"><Link to="/">View site <ArrowUpRight /></Link></Button><Button variant="glass" onClick={signOut}><LogOut /> Sign out</Button></div>
    </header>
    <nav className="admin-tabs" role="tablist" aria-label="Portfolio content">{tabs.map(t => <Button key={t} type="button" variant="ghost" role="tab" aria-selected={tab === t} aria-controls="admin-panel" id={`admin-tab-${t}`} onClick={() => setTab(t)}>{t}</Button>)}</nav>
    <section className="admin-panel" key={tab} id="admin-panel" role="tabpanel" aria-labelledby={`admin-tab-${tab}`}>
      {tab === 'CV' && <CvPanel />}
      {tab === 'Designs' && <DesignsPanel />}
      {tab === 'Blog' && <BlogPanel />}
      {tab === 'Projects' && <ProjectsPanel />}
      {tab === 'Skills' && <SkillsPanel />}
    </section>
  </main>;
}

function CvPanel() {
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { supabase.from('site_settings').select('value').eq('key', 'resume_url').maybeSingle().then(({ data }) => { setUrl(data?.value ?? ''); setLoading(false); }); }, []);
  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    if (file.type !== 'application/pdf') { toast.error('Please choose a PDF file.'); return; }
    setBusy(true);
    try {
      const newUrl = await uploadFile(file, 'cv');
      const { error } = await supabase.from('site_settings').upsert({ key: 'resume_url', value: newUrl, updated_at: new Date().toISOString() });
      if (error) throw error;
      setUrl(newUrl); toast.success('CV updated. Download buttons now use the new file.');
    } catch { toast.error('Upload failed. Please try again.'); } finally { setBusy(false); e.target.value = ''; }
  }
  return <div className="admin-card">
    <h2>CV / résumé</h2>
    <p className="text-muted-foreground">Upload a PDF. Every “Download résumé” button on your site will use it.</p>
    {loading ? <ListLoading count={1} /> : url && <a className="text-link" href={url} target="_blank" rel="noreferrer">Current CV <ArrowUpRight size={14} /></a>}
    <label className="upload-drop"><Upload size={18} /> {busy ? 'Uploading…' : 'Choose a new PDF'}<input type="file" accept="application/pdf" onChange={onFile} disabled={busy} hidden /></label>
  </div>;
}

function DesignsPanel() {
  const [items, setItems] = useState<Design[]>([]);
  const [form, setForm] = useState({ title: '', category: 'Logo', description: '' });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const load = () => supabase.from('designs').select('*').order('sort_order').order('created_at', { ascending: false }).then(({ data }) => { setItems(data ?? []); setLoading(false); });
  useEffect(() => { load(); }, []);
  async function add(e: FormEvent) {
    e.preventDefault();
    if (!file || !form.title.trim()) { toast.error('Add a title and an image.'); return; }
    setBusy(true);
    try {
      const image_url = await uploadFile(file, 'designs');
      const { error } = await supabase.from('designs').insert({ ...form, title: form.title.trim(), image_url });
      if (error) throw error;
      setForm({ title: '', category: form.category, description: '' }); setFile(null); (e.target as HTMLFormElement).reset();
      toast.success('Design added.'); load();
    } catch { toast.error('Could not add the design.'); } finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!confirm('Delete this design?')) return;
    await supabase.from('designs').delete().eq('id', id); load();
  }
  async function patch(d: Design, p: Partial<Design>) {
    const { error } = await supabase.from('designs').update(p).eq('id', d.id);
    if (error) toast.error('Could not save.'); else load();
  }
  function rename(d: Design) {
    const title = prompt('Title', d.title); if (title === null || !title.trim()) return;
    const description = prompt('Short description', d.description) ?? d.description;
    patch(d, { title: title.trim().slice(0, 120), description: description.slice(0, 300) });
  }
  return <div className="admin-card">
    <h2>Logos, flyers & designs</h2>
    <form className="contact-form admin-form" onSubmit={add}>
      <div className="form-row">
        <label>Title<input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} maxLength={120} required /></label>
        <label>Type<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Logo</option><option>Flyer</option><option>Poster</option><option>Branding</option><option>Social media</option><option>Other</option></select></label>
      </div>
      <label>Short description<input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} maxLength={300} /></label>
      <label>Image<input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] ?? null)} required /></label>
      <Button type="submit" variant="mint" disabled={busy}><Plus /> {busy ? 'Uploading…' : 'Add design'}</Button>
    </form>
    {loading ? <ListLoading /> : <div className="admin-thumbs">{items.map(d => <div key={d.id} className="admin-thumb" style={{ opacity: d.published ? 1 : 0.5 }}><MediaImage src={d.image_url} alt={d.title} loading="lazy" /><div><strong>{d.title}</strong><small>{d.category} · {d.published ? 'Visible' : 'Hidden'}</small></div><div className="admin-head-actions"><Button variant="glass" size="sm" onClick={() => patch(d, { published: !d.published })}>{d.published ? 'Hide' : 'Show'}</Button><Button variant="glass" size="icon" aria-label={`Edit ${d.title}`} onClick={() => rename(d)}><Pencil /></Button><Button variant="glass" size="icon" aria-label={`Delete ${d.title}`} onClick={() => remove(d.id)}><Trash2 /></Button></div></div>)}</div>}
    {!loading && !items.length && <p className="text-muted-foreground">No designs yet — add your first logo or flyer above.</p>}
  </div>;
}

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const emptyPost = { id: '', title: '', slug: '', excerpt: '', content: '', cover_url: '' as string | null, published: false };

function BlogPanel() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [edit, setEdit] = useState<typeof emptyPost | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const load = () => supabase.from('posts').select('*').order('created_at', { ascending: false }).then(({ data }) => { setPosts(data ?? []); setLoading(false); });
  const [preview, setPreview] = useState(false);
  useEffect(() => { load(); }, []);
  async function save(e: FormEvent) {
    e.preventDefault(); if (!edit) return;
    const slug = slugify(edit.slug || edit.title);
    if (!edit.title.trim() || !slug) { toast.error('Give the post a title.'); return; }
    setBusy(true);
    const existing = posts.find(p => p.id === edit.id);
    const row = { title: edit.title.trim(), slug, excerpt: edit.excerpt, content: edit.content, cover_url: edit.cover_url || null, published: edit.published, published_at: edit.published ? (existing?.published_at ?? new Date().toISOString()) : null };
    const { error } = edit.id ? await supabase.from('posts').update(row).eq('id', edit.id) : await supabase.from('posts').insert(row);
    setBusy(false);
    if (error) { toast.error(error.code === '23505' ? 'Another post already uses that link.' : 'Could not save the post.'); return; }
    toast.success(edit.published ? 'Post published.' : 'Draft saved.'); setEdit(null); load();
  }
  async function cover(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f || !edit) return;
    try { const url = await uploadFile(f, 'blog'); setEdit({ ...edit, cover_url: url }); } catch { toast.error('Cover upload failed.'); }
  }
  async function remove(id: string) { if (!confirm('Delete this post?')) return; await supabase.from('posts').delete().eq('id', id); load(); }

  if (edit) return <div className="admin-card">
    <h2>{edit.id ? 'Edit post' : 'New post'}</h2>
    <form className="contact-form admin-form" onSubmit={save}>
      <label>Title<input value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} maxLength={160} required /></label>
      <label>Link (optional)<input value={edit.slug} placeholder={slugify(edit.title) || 'my-first-post'} onChange={e => setEdit({ ...edit, slug: e.target.value })} maxLength={80} /></label>
      <label>Summary<input value={edit.excerpt} onChange={e => setEdit({ ...edit, excerpt: e.target.value })} maxLength={300} /></label>
      <label>Cover image<input type="file" accept="image/*" onChange={cover} /></label>
      {edit.cover_url && <MediaImage src={edit.cover_url} alt="" className="admin-cover" />}
      <div className="editor-mode" role="tablist" aria-label="Post editor"><Button type="button" role="tab" aria-selected={!preview} variant={preview ? 'glass' : 'studio'} onClick={() => setPreview(false)}>Write</Button><Button type="button" role="tab" aria-selected={preview} variant={preview ? 'studio' : 'glass'} onClick={() => setPreview(true)}>Preview</Button><ReadingTime minutes={articleDetails(edit.content).minutes} /></div>
      {preview ? <div className="markdown-preview"><MarkdownContent content={edit.content} /></div> : <label>Post<textarea rows={14} value={edit.content} onChange={e => setEdit({ ...edit, content: e.target.value })} placeholder={'## A heading\n\nYour story…'} /></label>}
      <label className="admin-check"><input type="checkbox" checked={edit.published} onChange={e => setEdit({ ...edit, published: e.target.checked })} /> Published (visible on the site)</label>
      <div className="admin-head-actions"><Button type="submit" variant="mint" disabled={busy}>Save</Button><Button type="button" variant="glass" onClick={() => setEdit(null)}>Cancel</Button></div>
    </form>
  </div>;

  return <div className="admin-card">
    <div className="admin-row-head"><h2>Blog posts</h2><Button variant="mint" onClick={() => setEdit({ ...emptyPost })}><Plus /> New post</Button></div>
    {loading ? <ListLoading /> : <ul className="admin-list">{posts.map(p => <li key={p.id}><div><strong>{p.title}</strong><small>{p.published ? 'Published' : 'Draft'} · /blog/{p.slug}</small></div><div className="admin-head-actions"><Button variant="glass" size="icon" aria-label="Edit" onClick={() => setEdit({ id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content, cover_url: p.cover_url, published: p.published })}><Pencil /></Button><Button variant="glass" size="icon" aria-label="Delete" onClick={() => remove(p.id)}><Trash2 /></Button></div></li>)}</ul>}
    {!loading && !posts.length && <p className="text-muted-foreground">No posts yet.</p>}
  </div>;
}

const emptyProject = { id: '', name: '', category: '', description: '', tags: '', url: '', repo: '', visual: 'ai', image_url: '' as string | null, sort_order: 99 };

function ProjectsPanel() {
  const [items, setItems] = useState<Project[]>([]);
  const [edit, setEdit] = useState<typeof emptyProject | null>(null);
  const [loading, setLoading] = useState(true);
  const load = () => supabase.from('projects').select('*').order('sort_order').then(({ data }) => { setItems(data ?? []); setLoading(false); });
  useEffect(() => { load(); }, []);
  async function save(e: FormEvent) {
    e.preventDefault(); if (!edit) return;
    const row = { name: edit.name.trim(), category: edit.category.toUpperCase(), description: edit.description, tags: edit.tags.split(',').map(t => t.trim()).filter(Boolean), url: edit.url.trim() || null, repo: edit.repo.trim() || null, visual: edit.visual, image_url: edit.image_url || null, sort_order: Number(edit.sort_order) || 0 };
    const { error } = edit.id ? await supabase.from('projects').update(row).eq('id', edit.id) : await supabase.from('projects').insert(row);
    if (error) { toast.error('Could not save the project.'); return; }
    toast.success('Project saved.'); setEdit(null); load();
  }
  const [uploading, setUploading] = useState(false);
  async function image(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f || !edit) return;
    if (!f.type.startsWith('image/')) { toast.error('Please choose an image.'); return; }
    setUploading(true);
    try { setEdit({ ...edit, image_url: await uploadFile(f, 'projects') }); toast.success('Cover added — press Save.'); } catch { toast.error('Cover upload failed.'); } finally { setUploading(false); e.target.value = ''; }
  }
  async function remove(id: string) { if (!confirm('Delete this project?')) return; await supabase.from('projects').delete().eq('id', id); load(); }
  if (edit) return <div className="admin-card"><h2>{edit.id ? 'Edit project' : 'New project'}</h2>
    <form className="contact-form admin-form" onSubmit={save}>
      <div className="form-row"><label>Name<input value={edit.name} onChange={e => setEdit({ ...edit, name: e.target.value })} required maxLength={120} /></label><label>Category<input value={edit.category} onChange={e => setEdit({ ...edit, category: e.target.value })} placeholder="FULL-STACK / AI PRODUCT" maxLength={80} /></label></div>
      <label>Description<textarea rows={3} value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} maxLength={400} /></label>
      <label>Tags (comma separated)<input value={edit.tags} onChange={e => setEdit({ ...edit, tags: e.target.value })} /></label>
      <div className="form-row"><label>Live site link<input type="url" value={edit.url} onChange={e => setEdit({ ...edit, url: e.target.value })} placeholder="https://" /></label><label>GitHub repo name<input value={edit.repo} onChange={e => setEdit({ ...edit, repo: e.target.value })} placeholder="WA-OTP-BOT" /></label></div>
      <div className="form-row"><label>Card art<select value={edit.visual} onChange={e => setEdit({ ...edit, visual: e.target.value })}><option value="ai">AI</option><option value="school">School</option><option value="bot">Bot</option><option value="ping">Monitoring</option><option value="maths">Maths</option></select></label><label>Order<input type="number" value={edit.sort_order} onChange={e => setEdit({ ...edit, sort_order: Number(e.target.value) })} /></label></div>
      <label>Cover image (optional, replaces card art)<input type="file" accept="image/*" onChange={image} disabled={uploading} /></label>
      {uploading && <p className="text-muted-foreground">Uploading cover…</p>}
      {edit.image_url && <div className="admin-head-actions"><MediaImage src={edit.image_url} alt="" className="admin-cover" /><Button type="button" variant="glass" onClick={() => setEdit({ ...edit, image_url: null })}>Remove cover</Button></div>}
      <div className="admin-head-actions"><Button type="submit" variant="mint" disabled={uploading}>Save</Button><Button type="button" variant="glass" onClick={() => setEdit(null)}>Cancel</Button></div>
    </form></div>;
  return <div className="admin-card">
    <div className="admin-row-head"><h2>Projects</h2><Button variant="mint" onClick={() => setEdit({ ...emptyProject })}><Plus /> New project</Button></div>
    {loading ? <ListLoading /> : <ul className="admin-list">{items.map(p => <li key={p.id}>{p.image_url && <MediaImage src={p.image_url} alt="" className="admin-cover admin-list-cover" />}<div><strong>{p.name}</strong><small>{p.category}{p.image_url ? ' · Cover image' : ''}</small></div><div className="admin-head-actions"><Button asChild variant="glass" size="icon"><Link to="/project/$projectId" params={{ projectId: p.id }} aria-label={`View ${p.name}`}><ArrowUpRight /></Link></Button><Button variant="glass" size="icon" aria-label="Edit" onClick={() => setEdit({ id: p.id, name: p.name, category: p.category, description: p.description, tags: p.tags.join(', '), url: p.url ?? '', repo: p.repo ?? '', visual: p.visual, image_url: p.image_url, sort_order: p.sort_order })}><Pencil /></Button><Button variant="glass" size="icon" aria-label="Delete" onClick={() => remove(p.id)}><Trash2 /></Button></div></li>)}</ul>}
  </div>;
}

const groups = ['Languages', 'Front end', 'Back end & data', 'Tools & automation', 'Graphic design'];

function SkillsPanel() {
  const [items, setItems] = useState<Skill[]>([]);
  const [draft, setDraft] = useState({ name: '', level: 80, group_title: 'Languages', mark: '' });
  const [loading, setLoading] = useState(true);
  const load = () => supabase.from('skills').select('*').order('sort_order').then(({ data }) => { setItems(data ?? []); setLoading(false); });
  useEffect(() => { load(); }, []);
  async function update(s: Skill, patch: Partial<Skill>) {
    setItems(items.map(i => i.id === s.id ? { ...i, ...patch } : i));
    const { error } = await supabase.from('skills').update(patch).eq('id', s.id);
    if (error) toast.error('Could not save.');
  }
  async function add(e: FormEvent) {
    e.preventDefault(); if (!draft.name.trim()) return;
    const { error } = await supabase.from('skills').insert({ ...draft, name: draft.name.trim(), mark: draft.mark || draft.name.slice(0, 2), sort_order: items.length + 1 });
    if (error) { toast.error('Could not add the skill.'); return; }
    setDraft({ ...draft, name: '', mark: '' }); load();
  }
  async function remove(id: string) { if (!confirm('Delete this skill?')) return; await supabase.from('skills').delete().eq('id', id); load(); }
  return <div className="admin-card">
    <h2>Skills</h2>
    {loading ? <ListLoading /> : <ul className="admin-list">{items.map(s => <li key={s.id}><div><strong>{s.name}</strong><small>{s.group_title}</small></div><div className="admin-head-actions"><input type="range" min={0} max={100} value={s.level} onChange={e => setItems(items.map(i => i.id === s.id ? { ...i, level: Number(e.target.value) } : i))} onPointerUp={e => update(s, { level: Number((e.target as HTMLInputElement).value) })} onKeyUp={e => update(s, { level: Number((e.target as HTMLInputElement).value) })} aria-label={`${s.name} level`} /><span className="skill-pct">{s.level}%</span><Button variant="glass" size="icon" aria-label="Delete" onClick={() => remove(s.id)}><Trash2 /></Button></div></li>)}</ul>}
    <form className="contact-form admin-form" onSubmit={add}>
      <div className="form-row"><label>New skill<input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} maxLength={60} /></label><label>Group<select value={draft.group_title} onChange={e => setDraft({ ...draft, group_title: e.target.value })}>{groups.map(g => <option key={g}>{g}</option>)}</select></label></div>
      <div className="form-row"><label>Level: {draft.level}%<input type="range" min={0} max={100} value={draft.level} onChange={e => setDraft({ ...draft, level: Number(e.target.value) })} /></label><label>Short badge (2–3 letters)<input value={draft.mark} onChange={e => setDraft({ ...draft, mark: e.target.value })} maxLength={4} /></label></div>
      <Button type="submit" variant="mint"><Plus /> Add skill</Button>
    </form>
  </div>;
}
