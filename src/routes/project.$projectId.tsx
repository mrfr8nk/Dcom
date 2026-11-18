import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getProject } from '@/lib/content.functions';
import { safeProjectLinks } from '@/lib/article';
import { Button } from '@/components/ui/button';
import { MediaImage } from '@/components/media-image';
import { ProjectVisual } from '@/components/project-visual';
import { SiteLoading } from '@/components/site-loading';

const projectQuery = (id: string) => queryOptions({ queryKey: ['project', id], queryFn: () => getProject({ data: { id } }) });

export const Route = createFileRoute('/project/$projectId')({
  loader: async ({ context, params }) => {
    const project = await context.queryClient.ensureQueryData(projectQuery(params.projectId));
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: project, params }) => {
    const title = project ? `${project.name} — Darrell Mucheri` : 'Project unavailable — Darrell Mucheri';
    const description = project?.description || 'Explore complete systems, AI products and developer tools by Darrell Mucheri.';
    const image = project?.image_url?.startsWith('https://') ? project.image_url : null;
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
      ...(image ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : []),
      ...(!project ? [{ name: 'robots', content: 'noindex' }] : []),
    ], links: [{ rel: 'canonical', href: `https://darrellmucheri.com/project/${params.projectId}` }] };
  },
  notFoundComponent: () => <main className="blog-page shell"><h1 className="blog-title">Project not found</h1><Link to="/project" className="text-link"><ArrowLeft size={14} /> All projects</Link></main>,
  pendingComponent: () => <SiteLoading view="post" />,
  pendingMs: 150,
  component: ProjectPage,
});

function ProjectPage() {
  const { projectId } = Route.useParams();
  const { data: project } = useSuspenseQuery(projectQuery(projectId));
  if (!project) return null;
  const links = safeProjectLinks(project);
  return <main className="blog-page shell project-detail-page">
    <nav className="detail-navigation" aria-label="Project navigation"><Link to="/project" className="text-link"><ArrowLeft size={14} /> All projects</Link><Link to="/" className="text-link">Portfolio <ArrowUpRight size={14} /></Link></nav>
    <header className="project-detail-head"><div className="eyebrow blog-eyebrow">{project.category || 'PROJECT'}</div><h1 className="blog-title text-load">{project.name}</h1><p className="post-lede">{project.description}</p><div className="project-detail-actions">{links.live && <Button asChild variant="studio"><a href={links.live} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight /></a></Button>}{links.repository && <Button asChild variant="glass"><a href={links.repository} target="_blank" rel="noopener noreferrer"><Github /> View source</a></Button>}</div></header>
    <div className="project-detail-cover reveal">{project.image_url ? <MediaImage src={project.image_url} alt={`${project.name} cover`} className="project-detail-image" /> : <ProjectVisual type={project.visual} index={0} />}</div>
    <section className="project-overview reveal"><div><div className="eyebrow">OVERVIEW</div><h2>About the project</h2><p>{project.description}</p></div>{project.tags.length > 0 && <aside><div className="eyebrow">TECHNOLOGIES & TAGS</div><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></aside>}</section>
    <div className="detail-bottom"><Link to="/project" className="text-link"><ArrowLeft size={14} /> Explore more projects</Link><Button asChild variant="glass"><Link to="/" hash="contact">Discuss a project <ArrowUpRight /></Link></Button></div>
  </main>;
}