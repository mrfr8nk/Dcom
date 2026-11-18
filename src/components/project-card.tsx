import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';
import { ProjectVisual } from '@/components/project-visual';
import { MediaImage } from '@/components/media-image';

export function ProjectCard({ project, index }: { project: Tables<'projects'>; index: number }) {
  return <Link className="project-card reveal" to="/project/$projectId" params={{ projectId: project.id }} aria-label={`View ${project.name}`}>
    <div className="project-copy"><div className="project-topline"><span className="project-index">{String(index + 1).padStart(2, '0')}</span><span className="project-category">{project.category}</span><ArrowUpRight size={24} className="project-arrow" /></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-open">View project <ArrowUpRight size={15} /></span></div>
    {project.image_url ? <div className="project-visual"><MediaImage src={project.image_url} alt={`${project.name} cover`} className="project-shot" loading="lazy" /></div> : <ProjectVisual type={project.visual} index={index} />}
  </Link>;
}