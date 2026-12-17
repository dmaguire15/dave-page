import { RichText } from '@/components/ui/rich-text';

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
          />
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            <RichText text={item} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300 md:text-sm"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
