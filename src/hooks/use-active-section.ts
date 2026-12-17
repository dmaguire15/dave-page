'use client';

import { useEffect, useState } from 'react';

/**
 * Which of the given page sections is most in view. Used by the nav bar to
 * highlight the current section.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const visibility = new Map<string, number>();
    const observers: IntersectionObserver[] = [];

    const pickMostVisible = () => {
      let bestId = '';
      let bestRatio = 0;
      visibility.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      setActiveSection(bestId);
    };

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          visibility.set(id, entry.intersectionRatio);
          pickMostVisible();
        },
        {
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
          rootMargin: '-80px 0px -40% 0px',
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    // The last section is short and sits at the very bottom, so it never
    // reaches the observed band. At the end of the page it is the current one.
    const lastId = sectionIds[sectionIds.length - 1];
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) setActiveSection(lastId);
      else pickMostVisible();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
