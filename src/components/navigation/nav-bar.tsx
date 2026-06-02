'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useActiveSectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';
import { MobileMenu } from './mobile-menu';
import { Menu } from 'lucide-react';

const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function NavBar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sectionIds = useMemo(
    () => (isHomePage ? NAV_SECTIONS.map((s) => s.id) : []),
    [isHomePage]
  );

  const activeSection = useActiveSectionObserver(sectionIds);

  // Show/hide nav based on scroll position
  useEffect(() => {
    if (!isHomePage) {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (sectionId: string) => {
    if (isHomePage) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-16',
          'bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50',
          'transition-transform duration-300 ease-in-out',
          isVisible ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
          {/* Left — Name */}
          {isHomePage ? (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-lg font-bold text-white hover:text-blue-300 transition-colors"
            >
              David Maguire
            </button>
          ) : (
            <Link
              href="/"
              className="text-lg font-bold text-white hover:text-blue-300 transition-colors"
            >
              David Maguire
            </Link>
          )}

          {/* Right — Desktop Links */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;

              if (isHomePage) {
                return (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={cn(
                      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'text-blue-400 bg-blue-500/10'
                        : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    )}
                  >
                    {section.label}
                  </button>
                );
              }

              return (
                <Link
                  key={section.id}
                  href={`/#${section.id}`}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors"
                >
                  {section.label}
                </Link>
              );
            })}
          </div>

          {/* Right — Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        sections={NAV_SECTIONS}
        activeSection={activeSection}
        isHomePage={isHomePage}
        onNavClick={handleNavClick}
      />
    </>
  );
}
