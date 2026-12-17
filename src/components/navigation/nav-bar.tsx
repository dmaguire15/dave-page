'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '@/hooks/use-active-section';
import { buttonVariants } from '@/components/ui/button';
import { sections, site } from '@/data/site';
import { cn } from '@/lib/utils';

const SECTION_IDS = sections.map((s) => s.id);
const NO_SECTIONS: readonly string[] = [];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400';

export function NavBar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(isHomePage ? SECTION_IDS : NO_SECTIONS);

  // Escape closes the mobile menu (its links close it themselves).
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkClass = (id: string) =>
    cn(
      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
      focusRing,
      isHomePage && activeSection === id
        ? 'bg-indigo-500/10 text-indigo-300'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4"
      >
        <Link
          href="/#top"
          className={cn(
            'rounded-md text-lg font-bold text-white hover:text-indigo-300',
            focusRing
          )}
        >
          {site.name}
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              aria-current={
                isHomePage && activeSection === section.id ? 'true' : undefined
              }
              className={linkClass(section.id)}
            >
              {section.label}
            </Link>
          ))}
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'ml-2'
            )}
          >
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className={cn(
            'rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white md:hidden',
            focusRing
          )}
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-6 w-6" />
          ) : (
            <Menu aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-slate-800 bg-slate-950 md:hidden"
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-1 px-4 py-3">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`/#${section.id}`}
              onClick={() => setMenuOpen(false)}
              className={cn(linkClass(section.id), 'py-3 text-base')}
            >
              {section.label}
            </Link>
          ))}
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            onClick={() => setMenuOpen(false)}
            className={cn(linkClass('resume'), 'py-3 text-base')}
          >
            Download resume
          </a>
        </div>
      </div>
    </header>
  );
}
