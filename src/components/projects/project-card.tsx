import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { StatCard } from '@/components/ui/stat-card';
import { ArrowRight } from 'lucide-react';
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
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

        {/* Case Study Link */}
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-medium text-sm md:text-base transition-colors group"
        >
          Read Case Study
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
