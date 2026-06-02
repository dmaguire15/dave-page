import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects';
import { StatCard } from '@/components/ui/stat-card';
import { cn } from '@/lib/utils';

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
  return {
    title: `${project.title} | David Maguire`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const statusColors: Record<string, string> = {
    yellow: 'bg-yellow-600/20 text-yellow-300',
    green: 'bg-green-600/20 text-green-300',
    gray: 'bg-gray-600/20 text-gray-300',
  };

  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;

  return (
    <main className="min-h-screen bg-gradient-to-t from-purple-900 via-indigo-800 to-black text-white">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
            <h1 className="text-3xl md:text-5xl font-bold">{project.title}</h1>
            <span
              className={cn(
                'px-3 py-1 rounded-full text-sm font-medium w-fit',
                statusColors[project.statusColor] ?? statusColors.gray
              )}
            >
              {project.status}
            </span>
          </div>
          <p className="text-lg md:text-xl text-gray-300 mb-6">
            {project.shortDescription}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-gray-900 font-semibold text-base md:text-lg px-6 py-3 rounded-lg transition-colors group"
            >
              Visit Live App
              <span className="text-gray-900/70 font-normal text-sm md:text-base">
                {liveHost}
              </span>
              <ExternalLink className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-12">
          {project.stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Case Study Content */}
        <div className="space-y-10">
          {/* The Problem */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-300 mb-4">
              The Problem
            </h2>
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50">
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {project.caseStudy.problem}
              </p>
            </div>
          </section>

          {/* The Approach */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-green-300 mb-4">
              The Approach
            </h2>
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 space-y-4">
              {project.caseStudy.approach.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-300 leading-relaxed text-base md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Key Challenges */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-purple-300 mb-4">
              Key Challenges
            </h2>
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50">
              <div className="space-y-4">
                {project.caseStudy.challenges.map((challenge, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <span className="text-purple-400 mt-1 shrink-0">▸</span>
                    <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* The Outcome */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-orange-300 mb-4">
              The Outcome
            </h2>
            <div className="bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50">
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {project.caseStudy.outcome}
              </p>
            </div>
          </section>

          {/* Tech Stack */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-300 mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {project.techTags.map((tag) => (
                <span
                  key={tag.label}
                  className={cn(
                    'px-3 md:px-4 py-2 rounded-lg text-sm md:text-base font-medium',
                    tag.colorClass
                  )}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
