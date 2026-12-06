import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SUBJECTS, SubjectItem } from '../data/posterData';

interface SubjectsSectionProps {
  onSelectSubjectForRegistration: (subjectName: string) => void;
}

export const SubjectsSection: React.FC<SubjectsSectionProps> = ({
  onSelectSubjectForRegistration,
}) => {
  const [activeId, setActiveId] = useState<string>(SUBJECTS[0].id);

  const renderCard = (subject: SubjectItem, colSpanClass: string) => {
    const isActive = activeId === subject.id;

    return (
      <article
        key={subject.id}
        className={`${colSpanClass} border transition-colors duration-150 flex flex-col justify-between p-6 sm:p-7 ${
          isActive
            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
            : 'bg-white text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A]'
        }`}
      >
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <span
              className={`font-mono text-sm tabular-nums ${
                isActive ? 'text-[#A3A3A3]' : 'text-[#737373]'
              }`}
            >
              {subject.number}
            </span>
            <span
              className={`text-xs font-medium ${
                isActive ? 'text-[#D4D4D4]' : 'text-[#525252]'
              }`}
            >
              {subject.classes}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight mb-3">
            {subject.name}
          </h3>

          <p
            className={`text-sm sm:text-[15px] leading-relaxed mb-6 ${
              isActive ? 'text-[#D4D4D4]' : 'text-[#525252]'
            }`}
          >
            {subject.summary}
          </p>

          <ul
            className={`space-y-2 text-sm border-t pt-5 mb-6 ${
              isActive
                ? 'border-[#262626] text-[#E5E5E5]'
                : 'border-[#F0F0F0] text-[#404040]'
            }`}
          >
            {subject.focusAreas.map((point) => (
              <li key={point} className="leading-snug">
                — {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => setActiveId(subject.id)}
            aria-pressed={isActive}
            className={`min-h-[40px] px-3.5 py-2 text-xs font-medium border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isActive
                ? 'border-[#525252] text-[#D4D4D4] focus-visible:outline-white'
                : 'border-[#D4D4D4] text-[#0A0A0A] hover:border-[#0A0A0A] focus-visible:outline-[#0A0A0A]'
            }`}
          >
            {isActive ? 'Highlighted' : 'Inspect Focus'}
          </button>

          <button
            type="button"
            onClick={() => onSelectSubjectForRegistration(subject.name)}
            className={`min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isActive
                ? 'text-white hover:opacity-80 focus-visible:outline-white'
                : 'text-[#0A0A0A] hover:underline underline-offset-4 focus-visible:outline-[#0A0A0A]'
            }`}
          >
            <span>Enroll in {subject.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="subjects" className="bg-[#F7F7F7] border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-[#525252] mb-2">
              Curriculum · Five Core Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A]">
              Subjects Taught at Rehbar
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#525252] max-w-md leading-relaxed">
            Every subject combines concept explanation, guided classroom exercises, and routine written assessments for steady progress.
          </p>
        </div>

        {/* Asymmetric editorial grid: 7 + 5 on row 1, 4 + 4 + 4 on row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {renderCard(SUBJECTS[0], 'md:col-span-7')}
          {renderCard(SUBJECTS[1], 'md:col-span-5')}
          {renderCard(SUBJECTS[2], 'md:col-span-4')}
          {renderCard(SUBJECTS[3], 'md:col-span-4')}
          {renderCard(SUBJECTS[4], 'md:col-span-4')}
        </div>
      </div>
    </section>
  );
};
