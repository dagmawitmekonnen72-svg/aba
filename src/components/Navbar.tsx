import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
  progress: number;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onOpenStudio: () => void;
}

const NAV_LINKS = [
  { href: '#timeline', label: 'Timeline' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#appreciation', label: 'Appreciation' },
  { href: '#letter', label: 'Letter' },
  { href: '#surprises', label: 'Surprises' },
];

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  progress,
  isEditMode,
  onToggleEditMode,
  onOpenStudio,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!visible) return null;

  return (
    <header className="sticky top-0 z-40 bg-[#6E1E2B]/90 backdrop-blur-md border-b border-[#E7C28D]/25 transition-opacity duration-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#opening"
          className="font-serif text-2xl font-medium tracking-tight text-[#F6DFC0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C28D]"
        >
          Still You
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Story sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5E4DC]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F6DFC0] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E7C28D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C28D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isEditMode) {
                onToggleEditMode();
              } else {
                onOpenStudio();
              }
            }}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C28D] ${
              isEditMode
                ? 'bg-[#E7C28D] text-[#4A141D] hover:bg-[#F6DFC0]'
                : 'border border-[#E7C28D]/75 text-[#F6DFC0] hover:bg-[#E7C28D] hover:text-[#4A141D]'
            }`}
          >
            {isEditMode ? 'Done Editing' : 'Customize'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 -mr-2 text-[#FAF0EA] hover:text-[#E7C28D] focus-visible:outline-2 focus-visible:outline-[#E7C28D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-[#4A141D]/70">
        <div
          className="h-full bg-[#E7C28D] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="md:hidden bg-[#6E1E2B] border-b border-[#E7C28D]/25 px-6 py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-base font-medium text-[#FAF0EA] hover:text-[#E7C28D] border-b border-[#E7C28D]/15 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
