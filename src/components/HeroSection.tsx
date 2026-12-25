import { ArrowDownRight, ExternalLink } from 'lucide-react';
import { PROJECT_ASSETS, STUDY_MISSION_URL } from '../data/projectData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Hero Content */}
          <div className="lg:col-span-6 animate-rise">
            <div className="flex items-center gap-3">
              <SafeImage
                src={PROJECT_ASSETS.logo}
                alt="FAES Science Project Emblem"
                className="h-11 w-11 rounded-lg border border-[#e2e8f0] bg-white p-1 object-contain"
                iconOnly
              />
              <span className="text-sm font-medium text-[#5b21b6]">
                Welcome to our educational initiative
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[#0f172a]"
            >
              FAES{' '}
              <span className="text-[#1d4ed8]">SCIENCE</span>{' '}
              <span className="text-[#6d28d9]">PROJECT</span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-[16.5px] leading-[1.68] text-[#334155]">
              Discover innovative school science projects, hands-on student experiments, and
              interactive digital education through our connected{' '}
              <strong className="font-semibold text-[#0f172a]">Study Mission</strong> learning
              platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#1e40af] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Visit Study Mission</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#exhibition"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-medium text-[#0f172a] hover:border-[#6d28d9] hover:text-[#6d28d9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Exhibition</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Exhibition Banner */}
          <div className="lg:col-span-6 animate-rise-delay">
            <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={PROJECT_ASSETS.heroBanner}
                  alt="FAES Science Project exhibition hall featuring solar energy models, optical prisms, and botanical displays"
                  className="h-full w-full object-cover"
                  fallbackLabel="FAES Science Exhibition Banner"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] bg-white px-5 py-3.5 text-[13px] text-[#475569]">
                <span className="font-medium text-[#0f172a]">
                  School Science Exhibition &amp; Innovation Lab
                </span>
                <span>Open Access · All Devices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
