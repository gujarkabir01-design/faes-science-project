import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROJECT_ASSETS } from '../data/projectData';
import { SafeImage } from './SafeImage';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Title */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          <SafeImage
            src={PROJECT_ASSETS.logo}
            alt="FAES SCIENCE PROJECT Logo"
            className="h-8 w-8 rounded-md border border-[#e2e8f0] bg-white object-contain"
            iconOnly
          />
          <span className="font-display text-[15px] sm:text-[16px] font-bold tracking-tight text-[#0f172a]">
            FAES <span className="text-[#1d4ed8]">SCIENCE</span>{' '}
            <span className="text-[#6d28d9]">PROJECT</span>
          </span>
        </a>

        {/* Desktop Navigation — All 6 required menu sections */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#1d4ed8] hover:underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Tablet/Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#e2e8f0] text-[#334155] hover:bg-[#f8fafc] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#e2e8f0] bg-white px-4 pb-5 pt-3 shadow-sm"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-[15px] font-medium text-[#0f172a] hover:bg-[#f5f7ff] hover:text-[#1d4ed8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
