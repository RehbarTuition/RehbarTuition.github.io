import React from 'react';
import { CENTRE_INFO } from '../data/posterData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-10 border-b border-[#262626]">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {CENTRE_INFO.name}
            </a>
            <p className="text-sm text-[#A3A3A3] mt-2">{CENTRE_INFO.tagline}</p>
            <p className="text-sm text-[#D4D4D4] mt-4">
              Venue: {CENTRE_INFO.venue}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#D4D4D4]"
          >
            <a href="#subjects" className="hover:text-white transition-colors whitespace-nowrap">
              Subjects
            </a>
            <a href="#fees" className="hover:text-white transition-colors whitespace-nowrap">
              Monthly Fees
            </a>
            <a href="#faculty" className="hover:text-white transition-colors whitespace-nowrap">
              Our Teachers
            </a>
            <a href="#ethos" className="hover:text-white transition-colors whitespace-nowrap">
              Principles
            </a>
            <a href="#register" className="hover:text-white transition-colors whitespace-nowrap">
              Register
            </a>
          </nav>

          <div className="text-sm md:text-right">
            <p className="text-xs text-[#A3A3A3] mb-2">Contact No.</p>
            <div className="flex flex-col gap-1.5 font-mono tabular-nums">
              {CENTRE_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="text-white hover:underline underline-offset-4"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A3A3A3]">
          <p>{CENTRE_INFO.name} · Classes Start From {CENTRE_INFO.startDate}</p>
          <p className="font-display italic text-sm text-[#D4D4D4]">
            {CENTRE_INFO.closingMotto}
          </p>
        </div>
      </div>
    </footer>
  );
};
