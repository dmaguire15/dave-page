'use client';

import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useCountUp } from '@/hooks/use-count-up';

interface StatCardProps {
  value: number;
  suffix: string;
  label: string;
  className?: string;
}

export function StatCard({ value, suffix, label, className }: StatCardProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.5,
    triggerOnce: true,
  });
  const { count, start, isComplete } = useCountUp({ end: value, duration: 1500 });

  useEffect(() => {
    if (isIntersecting) start();
  }, [isIntersecting, start]);

  return (
    <div
      ref={ref}
      className={cn(
        'bg-gray-800/50 rounded-xl p-4 md:p-6 backdrop-blur-sm border border-gray-700/50',
        'hover:border-green-500/50 transition-all duration-300 text-center',
        className
      )}
    >
      <div className="text-3xl md:text-4xl font-bold text-green-400">
        {count}
        {isComplete ? suffix : ''}
      </div>
      <div className="text-sm md:text-base text-gray-400 mt-1">{label}</div>
    </div>
  );
}
