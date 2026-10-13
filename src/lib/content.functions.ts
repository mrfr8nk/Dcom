import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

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
    sb.from('posts').select('id, slug, title, excerpt, cover_url, published_at').eq('published', true).order('published_at', { ascending: false }).limit(3),
  ]);
  const resume = settings.data?.find(s => s.key === 'resume_url')?.value || '/darrell-mucheri-resume.pdf';
  return { projects: projects.data ?? [], skills: skills.data ?? [], designs: designs.data ?? [], resume, posts: posts.data ?? [] };
});

export const listPosts = createServerFn({ method: 'GET' }).handler(async () => {
  const { data } = await publicClient().from('posts').select('id, slug, title, excerpt, cover_url, published_at').eq('published', true).order('published_at', { ascending: false });
  return data ?? [];
});

export const getPost = createServerFn({ method: 'GET' })
  .inputValidator((input: { slug: string }) => ({ slug: String(input.slug).slice(0, 200) }))
  .handler(async ({ data }) => {
    const { data: post } = await publicClient().from('posts').select('*').eq('slug', data.slug).eq('published', true).maybeSingle();
    return post ?? null;
  });
