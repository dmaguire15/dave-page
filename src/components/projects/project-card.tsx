import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ProjectStats } from '@/components/projects/project-stats';
import { TagList } from '@/components/ui/bullet-list';
import { buttonVariants } from '@/components/ui/button';
import type { Project } from '@/data/projects';

export function ProjectCard({ project }: { project: Project }) {
  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 md:p-8">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h3 className="text-xl font-bold text-white md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400 md:text-base">
            {project.language}
          </p>
        </div>
        {project.status === 'Live' && (
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
            Live
          </span>
        )}
      </div>

      <p className="mb-6 text-sm leading-relaxed text-slate-300 md:text-base">
        {project.summary}
      </p>

      <div className="mb-6">
        <ProjectStats project={project} />
      </div>

      <div className="mb-6">
        <TagList tags={project.techTags.map((t) => t.label)} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className={buttonVariants({ variant: 'default' })}
        >
          Read the case study
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: 'live' })}
          >
            Visit {liveHost}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
