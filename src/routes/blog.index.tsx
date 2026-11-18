import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { listPosts } from '@/lib/content.functions';
import { ArcText } from '@/components/arc-text';
import { MediaImage } from '@/components/media-image';
import { SiteLoading } from '@/components/site-loading';
import { ReadingTime } from '@/components/reading-meta';

const postsQuery = queryOptions({ queryKey: ['posts'], queryFn: () => listPosts() });

export const Route = createFileRoute('/blog/')({
  head: () => ({
    meta: [
      { title: 'Blog — Darrell Mucheri' },
      { name: 'description', content: 'Notes, build stories and ideas from Darrell Mucheri, a full-stack developer and designer in Harare, Zimbabwe.' },
      { property: 'og:title', content: 'Blog — Darrell Mucheri' },
      { property: 'og:description', content: 'Build stories, notes and ideas from a full-stack developer in Harare.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://darrellmucheri.com/blog' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://darrellmucheri.com/blog' }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  pendingComponent: () => <SiteLoading view="blog" />,
  pendingMs: 150,
  component: BlogIndex,
});

const formatDate = (d: string | null) => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

function BlogIndex() {
  const { data: posts } = useSuspenseQuery(postsQuery);
  return <main className="blog-page shell">
    <Link to="/" className="text-link"><ArrowLeft size={14} /> Back to portfolio</Link>
    <div className="eyebrow blog-eyebrow">BLOG</div>
    <h1 className="blog-title text-load">Notes from <ArcText>the build.</ArcText></h1>
    <p className="text-muted-foreground">Stories, lessons and ideas from the things I make.</p>
    <div className="blog-grid">{posts.map(p => <Link key={p.id} to="/blog/$slug" params={{ slug: p.slug }} className="project-card blog-card reveal">
      {p.cover_url ? <MediaImage src={p.cover_url} alt="" className="blog-cover" loading="lazy" /> : <div className="blog-cover blog-cover-empty">✳</div>}
      <div className="project-copy"><div className="project-topline"><span className="project-category">{formatDate(p.published_at)}</span><ArrowUpRight size={16} /></div><h3>{p.title}</h3><p>{p.excerpt}</p><ReadingTime minutes={p.readingMinutes} /></div>
    </Link>)}</div>
    {!posts.length && <p className="text-muted-foreground blog-empty">No posts yet — check back soon.</p>}
  </main>;
}
