import { ExternalLink } from 'lucide-react';
import { NAV_ITEMS, PROJECT_ASSETS, STUDY_MISSION_URL } from '../data/projectData';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="bg-white text-[#475569]">
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[#e2e8f0] pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <SafeImage
              src={PROJECT_ASSETS.logo}
              alt="FAES SCIENCE PROJECT Logo"
              className="h-9 w-9 rounded-md border border-[#e2e8f0] bg-white object-contain"
              iconOnly
            />
            <div>
              <p className="font-display text-[15px] font-bold text-[#0f172a]">
                FAES <span className="text-[#1d4ed8]">SCIENCE</span>{' '}
                <span className="text-[#6d28d9]">PROJECT</span>
              </p>
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1d4ed8] hover:underline"
              >
                <span>Visit Study Mission</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#1d4ed8] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[13px] text-[#64748b] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FAES SCIENCE PROJECT. All rights reserved.</p>
          <p>Independent school science educational website.</p>
        </div>
      </div>
    </footer>
  );
}
