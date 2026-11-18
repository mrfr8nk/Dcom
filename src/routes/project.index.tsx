import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { listProjects } from '@/lib/content.functions';
import { ArcText } from '@/components/arc-text';
import { ProjectCard } from '@/components/project-card';
import { SiteLoading } from '@/components/site-loading';

const projectsQuery = queryOptions({ queryKey: ['projects'], queryFn: () => listProjects() });

export const Route = createFileRoute('/project/')({
  head: () => ({ meta: [
    { title: 'Projects — Darrell Mucheri' },
    { name: 'description', content: 'Explore Darrell Mucheri’s complete web systems, AI products and developer tools, with project details and original live-site and repository links.' },
    { property: 'og:title', content: 'Projects — Darrell Mucheri' },
    { property: 'og:description', content: 'Selected systems, AI products and developer tools built by Darrell Mucheri.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://darrellmucheri.com/project' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery),
  pendingComponent: () => <SiteLoading view="project" />,
  pendingMs: 150,
  component: ProjectsPage,
});

function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(projectsQuery);
  return <main className="project-index-page"><div className="shell project-page-head"><Link to="/" className="text-link"><ArrowLeft size={14} /> Back to portfolio</Link><div className="eyebrow blog-eyebrow">SELECTED WORK</div><h1 className="blog-title text-load">Projects <ArcText>in practice.</ArcText></h1><p className="post-lede">Complete systems, thoughtful interfaces and tools that do the work.</p></div><section className="work-section"><div className="shell project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}{!projects.length && <p className="blog-empty">New projects are on the way.</p>}</div></section></main>;
}