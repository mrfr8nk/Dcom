import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { articleDetails } from '@/lib/article';

function publicClient() {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(process.env['SUPABASE_URL']!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization');
        h.set('apikey', key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getSiteContent = createServerFn({ method: 'GET' }).handler(async () => {
  const sb = publicClient();
  const [projects, skills, designs, settings, posts] = await Promise.all([
    sb.from('projects').select('*').order('sort_order'),
    sb.from('skills').select('*').order('sort_order'),
    sb.from('designs').select('*').eq('published', true).order('sort_order').order('created_at', { ascending: false }),
    sb.from('site_settings').select('key, value'),
    sb.from('posts').select('id, slug, title, excerpt, cover_url, published_at, content').eq('published', true).order('published_at', { ascending: false }).limit(3),
  ]);
  const resume = settings.data?.find(s => s.key === 'resume_url')?.value || '/darrell-mucheri-resume.pdf';
  return { projects: projects.data ?? [], skills: skills.data ?? [], designs: designs.data ?? [], resume, posts: (posts.data ?? []).map(({ content, ...post }) => ({ ...post, readingMinutes: articleDetails(content).minutes })) };
});

export const listPosts = createServerFn({ method: 'GET' }).handler(async () => {
  const { data, error } = await publicClient().from('posts').select('id, slug, title, excerpt, cover_url, published_at, content').eq('published', true).order('published_at', { ascending: false });
  if (error) throw new Error('Could not load blog posts.');
  return (data ?? []).map(({ content, ...post }) => ({ ...post, readingMinutes: articleDetails(content).minutes }));
});

export const getPost = createServerFn({ method: 'GET' })
  .inputValidator((input: { slug: string }) => ({ slug: String(input.slug).slice(0, 200) }))
  .handler(async ({ data }) => {
    const { data: post, error } = await publicClient().from('posts').select('*').eq('slug', data.slug).eq('published', true).maybeSingle();
    if (error) throw new Error('Could not load the post.');
    return post ?? null;
  });

export const listProjects = createServerFn({ method: 'GET' }).handler(async () => {
  const { data, error } = await publicClient().from('projects').select('*').order('sort_order');
  if (error) throw new Error('Could not load projects.');
  return data ?? [];
});

export const getProject = createServerFn({ method: 'GET' })
  .inputValidator((input: { id: string }) => ({ id: String(input.id).slice(0, 100) }))
  .handler(async ({ data }) => {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(data.id)) return null;
    const { data: project, error } = await publicClient().from('projects').select('*').eq('id', data.id).maybeSingle();
    if (error) throw new Error('Could not load the project.');
    return project ?? null;
  });
