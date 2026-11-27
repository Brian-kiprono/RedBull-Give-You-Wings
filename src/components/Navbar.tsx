import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_LINKS = [
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Drinks', href: '#drinks' },
  { label: 'Athletes', href: '#athletes' },
  { label: 'Events', href: '#events' },
];

export function Navbar({ onJoinClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/12 bg-[#060913]/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] rounded-sm"
        >
          <svg
            width="30"
            height="18"
            viewBox="0 0 60 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="30" cy="18" r="9.5" fill="#FFCC00" />
            <path
              d="M5 24C11 19 17 16 24 17.5L27 21.5C21 21 15 23 11 27L5 24Z"
              fill="#DB0A40"
            />
            <path
              d="M55 24C49 19 43 16 36 17.5L33 21.5C39 21 45 23 49 27L55 24Z"
              fill="#DB0A40"
            />
          </svg>
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            Red Bull
          </span>
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-200 transition-colors duration-150 hover:text-white border-b border-transparent hover:border-[#DB0A40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[#DB0A40] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B80835] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            Join Club
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white md:hidden hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#060913]/95 px-6 py-4 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-base font-medium text-slate-100 hover:text-white"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJoinClick();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#DB0A40] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B80835]"
            >
              Join Club
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
