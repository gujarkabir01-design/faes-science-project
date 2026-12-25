import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { STUDY_MISSION_URL } from '../data/projectData';

const HIGHLIGHTS = [
  'Topic-wise science quizzes designed for quick daily revision',
  'Works smoothly on mobile phones, tablets, and desktop browsers',
  'Free and open to students with zero signup or login required',
];

export function StudyMissionSection() {
  return (
    <section
      id="study-mission"
      aria-labelledby="study-mission-heading"
      className="scroll-mt-20 bg-[#f5f7ff] border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border border-[#dbeafe] bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#6d28d9]">Digital Learning Platform</p>
            <h2
              id="study-mission-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#0f172a] leading-tight"
            >
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1d4ed8] hover:underline underline-offset-4 transition-colors"
              >
                Study Mission
              </a>
            </h2>
            <p className="mt-3.5 max-w-[58ch] text-[15.5px] leading-[1.68] text-[#334155]">
              Our dedicated companion quiz website helps students reinforce classroom science topics
              through short, interactive practice sessions anytime. Click below to open Study
              Mission directly in a new tab.
            </p>

            <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#334155]">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#6d28d9] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#5b21b6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Visit Study Mission</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={STUDY_MISSION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[13px] text-[#1d4ed8] hover:underline underline-offset-4 break-all"
              >
                {STUDY_MISSION_URL}
              </a>
            </div>
          </div>

          {/* Clickable Interactive Platform Preview Card */}
          <div className="lg:col-span-5">
            <a
              href={STUDY_MISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Study Mission digital learning platform at mission-quiz.vercel.app"
              className="group block rounded-xl border border-[#cbd5e1] bg-[#f8fafc] p-6 transition-all hover:border-[#1d4ed8] hover:shadow-[0_6px_20px_rgba(29,78,216,0.1)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#e2e8f0] pb-4">
                <div>
                  <p className="font-display text-base font-bold text-[#0f172a]">Study Mission</p>
                  <p className="font-mono text-xs text-[#64748b]">mission-quiz.vercel.app</p>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1d4ed8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <svg
                viewBox="0 0 320 148"
                className="mt-5 h-auto w-full"
                role="img"
                aria-label="Study Mission quiz learning flow: Pick a topic, Answer interactive questions, Review progress"
              >
                <rect x="4" y="10" width="312" height="128" rx="10" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
                <rect x="20" y="28" width="96" height="8" rx="4" fill="#1d4ed8" />
                <rect x="20" y="46" width="220" height="6" rx="3" fill="#e2e8f0" />
                <rect x="20" y="68" width="132" height="24" rx="6" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.1" />
                <circle cx="35" cy="80" r="5" fill="#1d4ed8" />
                <rect x="47" y="77" width="84" height="6" rx="3" fill="#93c5fd" />
                <rect x="164" y="68" width="136" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.1" />
                <circle cx="179" cy="80" r="5" fill="#cbd5e1" />
                <rect x="191" y="77" width="88" height="6" rx="3" fill="#cbd5e1" />
                <rect x="20" y="102" width="132" height="24" rx="6" fill="#f5f3ff" stroke="#ddd6fe" strokeWidth="1.1" />
                <circle cx="35" cy="114" r="5" fill="#6d28d9" />
                <rect x="47" y="111" width="76" height="6" rx="3" fill="#c4b5fd" />
                <rect x="164" y="102" width="136" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.1" />
                <circle cx="179" cy="114" r="5" fill="#cbd5e1" />
                <rect x="191" y="111" width="72" height="6" rx="3" fill="#cbd5e1" />
              </svg>

              <p className="mt-4 text-center text-sm font-medium text-[#1d4ed8] group-hover:underline underline-offset-4">
                Click anywhere on this card to open Study Mission
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
