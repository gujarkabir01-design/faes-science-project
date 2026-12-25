import { BookOpen, FlaskConical, HelpCircle, Laptop, Lightbulb } from 'lucide-react';
import {
  PROJECT_FEATURES,
  STUDY_MISSION_URL,
  type FeatureIconName,
} from '../data/projectData';
import { ExternalLink } from 'lucide-react';

function FeatureIcon({ name }: { name: FeatureIconName }) {
  const baseClass = 'h-5 w-5';
  switch (name) {
    case 'laptop':
      return <Laptop className={baseClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'quiz':
      return <HelpCircle className={baseClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={baseClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={baseClass} strokeWidth={1.9} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={baseClass} strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  const topRow = PROJECT_FEATURES.slice(0, 2);
  const bottomRow = PROJECT_FEATURES.slice(2);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-20 bg-[#f8fafc] border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[620px]">
            <p className="text-sm font-medium text-[#6d28d9]">Project Features</p>
            <h2
              id="features-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#0f172a] leading-snug"
            >
              Built for hands-on science and digital study.
            </h2>
          </div>

          <a
            href={STUDY_MISSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0 text-sm font-semibold text-[#1d4ed8] hover:underline underline-offset-4"
          >
            <span>Visit Study Mission</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Bento Layout: 2 featured cards on top, 3 cards below */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {topRow.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col justify-between rounded-xl border border-[#dbeafe] bg-white p-7 transition-shadow hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1d4ed8]">
                    <FeatureIcon name={feature.icon} />
                  </div>
                  <span className="font-mono text-xs text-[#64748b] tabular-nums">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[21px] font-bold text-[#0f172a]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#6d28d9]">{feature.subtitle}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {bottomRow.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col rounded-xl border border-[#e2e8f0] bg-white p-6 transition-shadow hover:shadow-[0_6px_18px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f3ff] text-[#6d28d9]">
                  <FeatureIcon name={feature.icon} />
                </div>
                <span className="font-mono text-xs text-[#64748b] tabular-nums">
                  {feature.number}
                </span>
              </div>

              <h3 className="mt-4 font-display text-[19px] font-bold text-[#0f172a]">
                {feature.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#1d4ed8]">{feature.subtitle}</p>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
