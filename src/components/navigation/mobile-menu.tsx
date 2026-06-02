'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  sections: Array<{ id: string; label: string }>;
  activeSection: string;
  isHomePage: boolean;
  onNavClick: (sectionId: string) => void;
}

export function MobileMenu({
  isOpen,
  onClose,
  sections,
  activeSection,
  isHomePage,
  onNavClick,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 top-16 z-40 md:hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Menu Panel */}
      <div className="relative bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50">
        <div className="flex flex-col px-6 py-4 space-y-1">
          {sections.map((section) => {
            const isActive = activeSection === section.id;

            if (isHomePage) {
              return (
                <button
                  key={section.id}
                  onClick={() => onNavClick(section.id)}
                  className={cn(
                    'text-left px-4 py-3 rounded-lg text-base font-medium transition-colors',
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
                onClick={onClose}
                className="text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors"
              >
                {section.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
