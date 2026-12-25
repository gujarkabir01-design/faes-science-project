import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  EXHIBITION_ITEMS,
  LEARNING_ACTIVITIES,
  STUDY_MISSION_URL,
  type ExhibitCategory,
  type ExhibitionItem,
} from '../data/projectData';
import { SafeImage } from './SafeImage';

const CATEGORIES: ExhibitCategory[] = ['All', 'Energy & Physics', 'Life Science', 'Workshops'];

interface ExhibitionSectionProps {
  onSelectExhibit: (exhibit: ExhibitionItem) => void;
}

export function ExhibitionSection({ onSelectExhibit }: ExhibitionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExhibitCategory>('All');

  const visibleItems =
    selectedCategory === 'All'
      ? EXHIBITION_ITEMS
      : EXHIBITION_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="exhibition"
      aria-labelledby="exhibition-heading"
      className="scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Project Introduction & Category Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[600px]">
            <p className="text-sm font-medium text-[#6d28d9]">Science Exhibition</p>
            <h2
              id="exhibition-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#0f172a] leading-snug"
            >
              Student projects, working models, and learning activities.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
              Our school science exhibition brings together practical models across energy,
              microscopy, and electronics so visitors can observe concepts firsthand and ask
              questions directly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter exhibition projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#f1f5f9] p-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#1d4ed8] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exhibition Information Bar */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-[#64748b]">Exhibition Focus</p>
            <p className="mt-1 text-sm font-semibold text-[#0f172a]">
              Renewable Energy, Biology &amp; Electronics
            </p>
          </div>
          <div className="sm:border-l sm:border-[#e2e8f0] sm:pl-5">
            <p className="text-xs font-medium text-[#64748b]">Format</p>
            <p className="mt-1 text-sm font-semibold text-[#0f172a]">
              Live Working Models &amp; Lab Demonstrations
            </p>
          </div>
          <div className="sm:border-l sm:border-[#e2e8f0] sm:pl-5">
            <p className="text-xs font-medium text-[#64748b]">Digital Follow-Up</p>
            <a
              href={STUDY_MISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#1d4ed8] hover:underline underline-offset-2"
            >
              <span>Study Mission Quizzes</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Project Images Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white transition-shadow hover:shadow-[0_6px_20px_rgba(15,23,42,0.06)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f8fafc]">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  fallbackLabel={item.title}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#64748b]">
                  <span className="font-medium text-[#6d28d9]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.gradeLevel}</span>
                </div>

                <h3 className="mt-2 font-display text-[20px] font-bold text-[#0f172a] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectExhibit(item)}
                    className="text-left hover:text-[#1d4ed8] transition-colors"
                  >
                    {item.title}
                  </button>
                </h3>

                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
                  {item.summary}
                </p>

                <div className="mt-5 border-t border-[#e2e8f0] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectExhibit(item)}
                    className="text-sm font-semibold text-[#1d4ed8] hover:text-[#1e40af] hover:underline underline-offset-4"
                  >
                    Read project details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Student Learning Activities Subsection */}
        <div className="mt-16 border-t border-[#e2e8f0] pt-12">
          <div className="max-w-[560px]">
            <p className="text-sm font-medium text-[#1d4ed8]">Student Learning Activities</p>
            <h3 className="mt-1.5 font-display text-[24px] font-bold tracking-tight text-[#0f172a]">
              How students participate during the exhibition
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {LEARNING_ACTIVITIES.map((activity) => (
              <div key={activity.number} className="border-t border-[#cbd5e1] pt-5">
                <span className="font-mono text-xs font-medium text-[#6d28d9] tabular-nums">
                  {activity.number}
                </span>
                <h4 className="mt-2 font-display text-[17px] font-semibold text-[#0f172a]">
                  {activity.title}
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExhibitModalProps {
  exhibit: ExhibitionItem | null;
  onClose: () => void;
}

export function ExhibitModal({ exhibit, onClose }: ExhibitModalProps) {
  if (!exhibit) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exhibit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[660px] max-h-[90vh] overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#e2e8f0] bg-white px-6 py-4">
          <div className="text-xs text-[#64748b]">
            <span className="font-medium text-[#6d28d9]">{exhibit.category}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{exhibit.gradeLevel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f172a] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f8fafc]">
            <SafeImage
              src={exhibit.image}
              alt={exhibit.title}
              className="h-full w-full object-cover"
              fallbackLabel={exhibit.title}
            />
          </div>

          <div>
            <h3
              id="exhibit-modal-title"
              className="font-display text-[22px] font-bold text-[#0f172a] leading-snug"
            >
              {exhibit.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">{exhibit.summary}</p>
          </div>

          <div className="border-t border-[#e2e8f0] pt-4">
            <h4 className="font-display text-sm font-semibold text-[#0f172a]">Objective</h4>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
              {exhibit.objective}
            </p>
          </div>

          <div className="border-t border-[#e2e8f0] pt-4">
            <h4 className="font-display text-sm font-semibold text-[#0f172a]">
              Materials &amp; Equipment
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] text-[#475569]">
              {exhibit.materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#e2e8f0] pt-4">
            <h4 className="font-display text-sm font-semibold text-[#0f172a]">Key Observation</h4>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
              {exhibit.observation}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#e2e8f0] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#334155] hover:bg-[#f8fafc] transition-colors"
            >
              Close
            </button>
            <a
              href={STUDY_MISSION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors"
            >
              <span>Visit Study Mission</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
