import { createFileRoute } from '@tanstack/react-router';

// Serves uploaded portfolio files (CV, designs, blog covers) from the private media bucket.
// Everything stored there is meant to be public on the site.
export const Route = createFileRoute('/media/$')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = String(params._splat ?? '');
        if (!path || path.includes('..') || path.startsWith('/')) return new Response('Not found', { status: 404 });
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
        const { data, error } = await supabaseAdmin.storage.from('media').download(path);
        if (error || !data) return new Response('Not found', { status: 404 });
        return new Response(data, {
          headers: {
            'content-type': data.type || 'application/octet-stream',
            'cache-control': 'public, max-age=31536000, immutable',
          },
        });
      },
    },
  },
});
