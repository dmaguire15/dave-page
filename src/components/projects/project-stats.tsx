import { StatCard } from '@/components/ui/stat-card';
import { fetchAtlasStats } from '@/lib/atlas-stats';
import type { Project } from '@/data/projects';

/**
 * Stats grid for a project. Any stat carrying a `liveKey` is read from Atlas's
 * public API on the server (cached for an hour), so the numbers are in the
 * HTML the visitor receives. The values in `projects.ts` are the fallback when
 * the API cannot be reached.
 */
export async function ProjectStats({ project }: { project: Project }) {
  const hasLiveStats = project.stats.some((s) => s.liveKey);
  const live = hasLiveStats ? await fetchAtlasStats() : null;

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {project.stats.map((stat) => (
          <StatCard
            key={stat.label}
            value={(stat.liveKey && live?.[stat.liveKey]) || stat.value}
            suffix={stat.suffix}
            label={stat.label}
            format={stat.format}
          />
        ))}
      </div>
      {hasLiveStats && (
        <p className="mt-2 text-xs text-slate-400">
          {live?.live ? (
            <>
              <span
                aria-hidden="true"
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle"
              />
              Live from the Atlas production API
            </>
          ) : (
            <>Last measured from the Atlas production API</>
          )}
        </p>
      )}
    </div>
  );
}
