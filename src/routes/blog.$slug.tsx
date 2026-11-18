import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { getPost } from '@/lib/content.functions';
import { MediaImage } from '@/components/media-image';
import { SiteLoading } from '@/components/site-loading';
import { MarkdownContent } from '@/components/markdown-content';
import { ReadingTime } from '@/components/reading-meta';
import { articleDetails } from '@/lib/article';

const postQuery = (slug: string) => queryOptions({ queryKey: ['post', slug], queryFn: () => getPost({ data: { slug } }) });

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ context, params }) => {
    const post = await context.queryClient.ensureQueryData(postQuery(params.slug));
    if (!post) throw notFound();
    return { title: post.title, excerpt: post.excerpt, cover: post.cover_url };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [
      { title: 'Post not found — Darrell Mucheri' },
      { name: 'description', content: 'This post is not available. Browse Darrell Mucheri’s latest build notes.' },
      { property: 'og:title', content: 'Post not found — Darrell Mucheri' },
      { property: 'og:description', content: 'Browse the latest build notes from Darrell Mucheri.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex' },
    ] };
    const url = `https://darrellmucheri.com/blog/${params.slug}`;
    const image = loaderData.cover?.startsWith('https://') ? loaderData.cover : null;
    return {
      meta: [
        { title: `${loaderData.title} — Darrell Mucheri` },
        { name: 'description', content: loaderData.excerpt || loaderData.title },
        { property: 'og:title', content: loaderData.title },
        { property: 'og:description', content: loaderData.excerpt || loaderData.title },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: url },
        { name: 'twitter:card', content: 'summary_large_image' },
        ...(image ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : []),
      ],
      links: [{ rel: 'canonical', href: url }],
    };
  },
  notFoundComponent: () => <main className="blog-page shell"><h1 className="blog-title">Post not found</h1><Link to="/blog" className="text-link"><ArrowLeft size={14} /> All posts</Link></main>,
  pendingComponent: () => <SiteLoading view="post" />,
  pendingMs: 150,
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));
  if (!post) return null;
  const details = articleDetails(post.content);
  return <main className="blog-page shell post-page">
    <Link to="/blog" className="text-link"><ArrowLeft size={14} /> All posts</Link>
    <div className="eyebrow blog-eyebrow">{post.published_at ? new Date(post.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'BLOG'}</div>
    <h1 className="blog-title text-load">{post.title}</h1>
    <div className="article-meta"><span>Darrell Mucheri</span><ReadingTime minutes={details.minutes} /></div>
    {post.excerpt && <p className="post-lede">{post.excerpt}</p>}
    {post.cover_url && <MediaImage src={post.cover_url} alt="" className="post-cover" />}
    {details.headings.length > 1 && <nav className="article-contents" aria-label="On this page"><div className="eyebrow">ON THIS PAGE</div>{details.headings.map(heading => <a key={heading.id} href={`#${heading.id}`}>{heading.title}</a>)}</nav>}
    <article className="post-body"><MarkdownContent content={post.content} /></article>
    <div className="detail-bottom"><Link to="/blog" className="text-link"><ArrowLeft size={14} /> More from the build</Link></div>
  </main>;
}
