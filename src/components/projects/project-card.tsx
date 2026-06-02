import React from 'react';
import { cn } from '@/lib/utils';
import { StatCard } from '@/components/ui/stat-card';
import { ExternalLink } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusColors: Record<string, string> = {
    yellow: 'bg-yellow-600/20 text-yellow-300',
    green: 'bg-green-600/20 text-green-300',
    gray: 'bg-gray-600/20 text-gray-300',
  };

  const borderColors: Record<string, string> = {
    green: 'hover:border-green-500/50',
    blue: 'hover:border-blue-500/50',
    purple: 'hover:border-purple-500/50',
  };

  return (
    <div className="relative">
      <div
        className={cn(
          'bg-gray-800/50 rounded-xl p-6 md:p-8 backdrop-blur-sm border border-gray-700/50 transition-all duration-300',
          borderColors[project.accentColor] ?? 'hover:border-green-500/50'
        )}
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-green-300 mb-1">
              {project.title}
            </h3>
            <h4 className="text-lg md:text-xl text-gray-300 mb-2">
              {project.language}
            </h4>
          </div>
          <div className="flex items-center space-x-2">
            <span
              className={cn(
                'px-3 py-1 rounded-full text-sm font-medium',
                statusColors[project.statusColor] ?? statusColors.gray
              )}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-gray-300 mb-6">
          {project.shortDescription}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6">
          {project.stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              className="p-3 md:p-4"
            />
          ))}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1 md:gap-2 mb-6">
          {project.techTags.map((tag) => (
            <span
              key={tag.label}
              className={cn(
                'px-2 md:px-3 py-1 rounded-lg text-xs md:text-sm',
                tag.colorClass
              )}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-gray-900 font-semibold text-sm md:text-base px-5 py-2.5 rounded-lg transition-colors group"
            >
              Visit Live App
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
