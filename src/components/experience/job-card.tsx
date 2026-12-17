import { BulletList, TagList } from '@/components/ui/bullet-list';
import { Expandable } from '@/components/ui/expandable';
import type { Job } from '@/data/experience';

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function JobCard({ job }: { job: Job }) {
  const more = job.moreBullets ?? [];

  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 md:p-8">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white md:text-2xl">
            {job.title}
          </h3>
          <p className="mt-1 text-base text-indigo-300 md:text-lg">
            {job.company}
          </p>
        </div>
        <div className="flex items-center gap-2 md:pt-1">
          {job.current && (
            <span className="rounded-full bg-emerald-500/15 px-3 py-0.5 text-sm font-medium text-emerald-300">
              Current
            </span>
          )}
          <span className="whitespace-nowrap text-sm text-slate-400">
            {job.dates}
          </span>
        </div>
      </div>

      {job.context && (
        <p className="mb-5 text-sm italic text-slate-400">{job.context}</p>
      )}

      <div className="space-y-3">
        <BulletList items={job.bullets} />
        {more.length > 0 && (
          <Expandable
            id={`${slugify(job.company)}-more`}
            showLabel={`Show ${more.length} more`}
            hideLabel="Show fewer"
          >
            <div className="pb-3">
              <BulletList items={more} />
            </div>
          </Expandable>
        )}
      </div>

      <div className="mt-6">
        <TagList tags={job.tags} />
      </div>
    </article>
  );
}
