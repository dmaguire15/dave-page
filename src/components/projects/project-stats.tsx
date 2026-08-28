'use client';

import React, { useEffect, useState } from 'react';
import { StatCard } from '@/components/ui/stat-card';
import type { AtlasStats } from '@/lib/atlas-stats';
import type { Project } from '@/data/projects';

interface ProjectStatsProps {
  project: Project;
  /** Extra classes for each stat card (the home page card uses tighter padding). */
  cardClassName?: string;
}

/**
 * Stats grid for a project. Any stat carrying a `liveKey` is refreshed from
 * Atlas's public API via /api/atlas-stats; the values in `projects.ts` are the
 * fallback so the grid renders immediately and still shows something sensible
 * if the API is unreachable.
 */
export function ProjectStats({ project, cardClassName }: ProjectStatsProps) {
  const hasLiveStats = project.stats.some((s) => s.liveKey);
  const [live, setLive] = useState<AtlasStats | null>(null);

  useEffect(() => {
    if (!hasLiveStats) return;
    let cancelled = false;

    fetch('/api/atlas-stats', { signal: AbortSignal.timeout(8000) })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AtlasStats | null) => {
        if (!cancelled && data) setLive(data);
      })
      .catch(() => {
        // Keep the fallback numbers already on screen.
      });

    return () => {
      cancelled = true;
    };
  }, [hasLiveStats]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        {project.stats.map((stat) => (
          <StatCard
            key={stat.label}
            value={(stat.liveKey && live?.[stat.liveKey]) || stat.value}
            suffix={stat.suffix}
            label={stat.label}
            format={stat.format}
            className={cardClassName}
          />
        ))}
      </div>
      {hasLiveStats && (
        <p className="text-xs text-gray-500 mt-2 text-center">
          {live?.live ? (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 align-middle" />
              Live from the Atlas production API
            </>
          ) : (
            <>Last measured from the Atlas production API</>
          )}
        </p>
      )}
    </>
  );
}
