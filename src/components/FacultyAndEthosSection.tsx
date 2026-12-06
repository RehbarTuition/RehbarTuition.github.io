import React from 'react';
import { CENTRE_INFO, ETHOS_PRINCIPLES, TEACHERS } from '../data/posterData';

export const FacultyAndEthosSection: React.FC = () => {
  return (
    <section className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Our Teachers */}
        <div id="faculty" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#A3A3A3] tracking-wide mb-2">
                Our Teachers · Dedicated Faculty
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Guided by Qualified Educators
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#D4D4D4] max-w-md leading-relaxed">
              Direct classroom mentorship focused on strong fundamentals, consistent daily practice, and individual attention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {TEACHERS.map((teacher) => (
              <article
                key={teacher.id}
                className="border border-[#262626] p-7 sm:p-9 flex flex-col justify-between bg-[#111111]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#262626]">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 border border-[#404040] flex items-center justify-center font-display text-xl font-semibold text-white shrink-0"
                    >
                      {teacher.initials}
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-medium text-white tracking-wide">
                        {teacher.qualification}
                      </p>
                      <p className="text-xs text-[#A3A3A3] mt-1">{teacher.discipline}</p>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white mt-6 mb-3">
                    {teacher.name}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#D4D4D4] leading-relaxed tracking-[0.01em]">
                    {teacher.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-14 sm:my-20 border-t border-[#262626]" />

        {/* Guiding Principles (6 mottos from the poster) */}
        <div id="ethos" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#A3A3A3] tracking-wide mb-2">
                Student Discipline · {CENTRE_INFO.tagline}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Six Daily Principles
              </h2>
            </div>
            <p className="font-display italic text-lg sm:text-xl text-[#D4D4D4]">
              “{CENTRE_INFO.closingMotto}.”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
            {ETHOS_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-8 border-r border-b border-[#262626] flex flex-col justify-between gap-4"
              >
                <span className="font-mono text-xs text-[#A3A3A3] tabular-nums">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-[#D4D4D4] mt-1.5 tracking-[0.01em]">
                    {item.subline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
