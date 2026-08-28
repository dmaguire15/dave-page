'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
}

export function useCountUp({ end, duration = 1500 }: UseCountUpOptions) {
  const [count, setCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const hasStarted = useRef(false);

  const start = useCallback(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutQuart for satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
        setIsComplete(true);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  }, [end, duration]);

  // The end value can change after the animation has already run — the Atlas
  // project stats arrive from the API after mount. Snap straight to the new
  // number rather than replaying the count from zero, which reads as a glitch.
  useEffect(() => {
    if (!hasStarted.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setCount(end);
    setIsComplete(true);
  }, [end]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { count, start, isComplete };
}
