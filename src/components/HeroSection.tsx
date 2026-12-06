import React from 'react';
import { ArrowRight, Eye, Phone } from 'lucide-react';
import { CENTRE_INFO } from '../data/posterData';
import { RehbarEmblem } from './RehbarEmblem';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onOpenPoster: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterClick,
  onOpenPoster,
}) => {
  return (
    <section id="top" className="bg-white border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* Asymmetric 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Editorial headline & proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 sm:py-2">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#525252] mb-6">
                <span className="text-[#0A0A0A] font-semibold">{CENTRE_INFO.admissionStatus}</span>
                <span aria-hidden="true">·</span>
                <span>Classes Start {CENTRE_INFO.startDate}</span>
                <span aria-hidden="true">·</span>
                <span>Classes 1st to 9th</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#0A0A0A] leading-[1.08] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4.15rem)' }}
              >
                {CENTRE_INFO.heroMotto}.
              </h1>

              <p className="text-base sm:text-lg text-[#404040] leading-relaxed max-w-[58ch] mb-8">
                Structured classroom coaching in Maths, English, Urdu, Science, and Geography — built on daily practice, personal guidance, and clear academic goals for students from Class 1 to Class 9.
              </p>
            </div>

            {/* Single primary CTA + quiet direct call link */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <span>Register for Admission</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`tel:${CENTRE_INFO.phones[0]}`}
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[48px] px-4 py-3 text-sm font-medium text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CENTRE_INFO.phones[0]}</span>
              </a>
            </div>
          </div>

          {/* Right column: Ink-black architectural crest & session manifesto */}
          <div className="lg:col-span-5 bg-[#0A0A0A] text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between lg:h-full">
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#262626]">
                <RehbarEmblem className="w-20 h-14 text-white shrink-0" />
                <div className="text-right">
                  <p className="text-xs font-mono text-[#A3A3A3] tracking-wide">
                    New Session
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
                    {CENTRE_INFO.startDate}
                  </p>
                </div>
              </div>

              <div className="py-7 border-b border-[#262626]">
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {CENTRE_INFO.name}
                </p>
                <p className="text-sm sm:text-base text-[#D4D4D4] tracking-wide mt-2">
                  {CENTRE_INFO.tagline}
                </p>
              </div>

              <dl className="py-6 space-y-4 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#A3A3A3]">Venue</dt>
                  <dd className="text-white font-medium sm:text-right">{CENTRE_INFO.venue}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#A3A3A3]">Teachers</dt>
                  <dd className="text-white font-medium sm:text-right">
                    Mohd Aqib Rather · Musharaf Majeed
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#A3A3A3]">Contact</dt>
                  <dd className="font-mono tabular-nums text-white sm:text-right">
                    {CENTRE_INFO.phones[0]} / {CENTRE_INFO.phones[1]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#262626]">
              <button
                type="button"
                onClick={onOpenPoster}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white border border-[#404040] hover:border-white hover:bg-white hover:text-[#0A0A0A] transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>View Original Poster</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column structured facts strip below hero split */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E5E5E5] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tabular-nums">
              15 Dec
            </p>
            <p className="text-sm text-[#525252] mt-1">Classes commence</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tabular-nums">
              1st – 9th
            </p>
            <p className="text-sm text-[#525252] mt-1">School classes taught</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tabular-nums">
              05
            </p>
            <p className="text-sm text-[#525252] mt-1">Core subjects covered</p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tabular-nums">
              ₹600 – ₹1,500
            </p>
            <p className="text-sm text-[#525252] mt-1">Transparent monthly fees</p>
          </div>
        </div>
      </div>
    </section>
  );
};
