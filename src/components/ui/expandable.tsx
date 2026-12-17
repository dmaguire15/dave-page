'use client';

import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExpandableProps {
  /** Unique id for the collapsible region (links the button to it). */
  id: string;
  showLabel: string;
  hideLabel: string;
  /** 'inline' is a text link under a list; 'block' is a centred button. */
  variant?: 'inline' | 'block';
  children: React.ReactNode;
}

/**
 * Content that is collapsed by default. While collapsed it is `hidden`, so it
 * is out of the tab order and not read out, instead of merely being squeezed
 * to zero height.
 */
export function Expandable({
  id,
  showLabel,
  hideLabel,
  variant = 'inline',
  children,
}: ExpandableProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (!next) {
      // The content above the button just disappeared; keep the button in view.
      requestAnimationFrame(() =>
        buttonRef.current?.scrollIntoView({ block: 'nearest' })
      );
    }
  };

  const Icon = open ? ChevronUp : ChevronDown;

  return (
    <>
      <div id={id} hidden={!open}>
        {children}
      </div>
      <div className={variant === 'block' ? 'flex justify-center' : undefined}>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400',
            variant === 'block'
              ? 'border border-slate-700 px-5 py-2.5 text-slate-200 hover:border-slate-500 hover:text-white'
              : 'text-indigo-300 hover:text-indigo-200'
          )}
        >
          {open ? hideLabel : showLabel}
          <Icon aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
