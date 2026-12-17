import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects';
import type { CaseStudyItem } from '@/data/projects';
import { ProjectStats } from '@/components/projects/project-stats';
import { TagList } from '@/components/ui/bullet-list';
import { buttonVariants } from '@/components/ui/button';
import { site } from '@/data/site';

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  const title = `${project.title} case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article',
      url: `/projects/${project.slug}`,
      title,
      description: project.summary,
    },
  };
}

const cardClass =
  'rounded-xl border border-slate-800 bg-slate-900/70 p-6 md:p-8';
const headingClass = 'mb-4 text-2xl font-bold text-white md:text-3xl';
const bodyClass = 'text-base leading-relaxed text-slate-300 md:text-lg';

function TitledItems({ items }: { items: CaseStudyItem[] }) {
  return (
    <div className={`${cardClass} space-y-6`}>
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="mb-1.5 text-lg font-semibold text-white md:text-xl">
            {item.title}
          </h3>
          <p className={bodyClass}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;
  const { caseStudy } = project;

  return (
    <main id="main">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-24 md:pt-28">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 rounded-md text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to projects
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              {project.title}
            </h1>
            {project.status === 'Live' && (
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
                Live
              </span>
            )}
          </div>
          <p className="mb-6 text-lg leading-relaxed text-slate-300 md:text-xl">
            {project.shortDescription}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'live', size: 'lg' })}
            >
              Visit {liveHost}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </header>

        <div className="mb-12">
          <ProjectStats project={project} />
        </div>

        <div className="space-y-12">
          <section>
            <h2 className={headingClass}>The Problem</h2>
            <div className={cardClass}>
              <p className={bodyClass}>{caseStudy.problem}</p>
            </div>
          </section>

          <section>
            <h2 className={headingClass}>How It Fits Together</h2>
            <ol className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {caseStudy.pipeline.map((stage, i) => (
                <li key={stage} className="flex">
                  <span className="flex h-full w-full items-center rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
                    <span className="mr-3 text-slate-500">{i + 1}</span>
                    {stage}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={headingClass}>The Approach</h2>
            <TitledItems items={caseStudy.approach} />
          </section>

          <section>
            <h2 className={headingClass}>Key Challenges</h2>
            <TitledItems items={caseStudy.challenges} />
          </section>

          <section>
            <h2 className={headingClass}>The Outcome</h2>
            <div className={cardClass}>
              <p className={bodyClass}>{caseStudy.outcome}</p>
            </div>
          </section>

          <section>
            <h2 className={headingClass}>Tech Stack</h2>
            <TagList tags={project.techTags.map((t) => t.label)} />
          </section>

          {/* Where to go next */}
          <section className={`${cardClass} text-center`}>
            <h2 className="text-xl font-semibold text-white md:text-2xl">
              Want to talk about this work?
            </h2>
            <p className="mt-3 text-slate-300">
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                {site.email}
              </a>
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={site.resumePath}
                download={site.resumeFileName}
                className={buttonVariants({ variant: 'default' })}
              >
                Download resume
              </a>
              <Link
                href="/#experience"
                className={buttonVariants({ variant: 'outline' })}
              >
                See my experience
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
