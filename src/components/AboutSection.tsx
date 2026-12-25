import { PROJECT_ASSETS } from '../data/projectData';
import { SafeImage } from './SafeImage';

const GOALS = [
  {
    number: '01',
    title: 'Innovative Learning Ideas',
    description:
      'Turning classroom concepts into memorable visual models and interactive explanations students enjoy exploring.',
  },
  {
    number: '02',
    title: 'Practical Science Projects',
    description:
      'Hands-on experiments in clean energy, plant biology, and basic electronics that encourage careful observation.',
  },
  {
    number: '03',
    title: 'Digital Education Access',
    description:
      'Connecting physical exhibition booths with our online Study Mission platform for continuous, self-paced practice.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#6d28d9]">About Us</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#0f172a] leading-snug"
            >
              An educational initiative connecting curiosity with digital learning.
            </h2>

            <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#334155] max-w-[58ch]">
              <p>
                <strong className="font-semibold text-[#0f172a]">FAES SCIENCE PROJECT</strong> is an
                educational initiative created to showcase innovative learning ideas, science
                projects, and digital education in one clear, welcoming space.
              </p>
              <p>
                Our goal is to help students learn by doing—pairing hands-on school science
                exhibitions and guided classroom workshops with open digital quizzes through Study
                Mission.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
              <SafeImage
                src={PROJECT_ASSETS.exhibitionHall}
                alt="Students presenting science displays and optical experiments in a sunlit hall"
                className="h-full w-full object-cover"
                fallbackLabel="FAES Science Project Initiative"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {GOALS.map((goal) => (
            <div key={goal.number} className="border-t border-[#cbd5e1] pt-5">
              <span className="font-mono text-xs font-medium text-[#1d4ed8] tabular-nums">
                {goal.number}
              </span>
              <h3 className="mt-2 font-display text-[18px] font-semibold text-[#0f172a]">
                {goal.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">
                {goal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
