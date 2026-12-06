import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CENTRE_INFO } from '../data/posterData';

interface NavbarProps {
  onRegisterClick: () => void;
}

const NAV_LINKS = [
  { label: 'Subjects', href: '#subjects' },
  { label: 'Fees', href: '#fees' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Ethos', href: '#ethos' },
];

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileRegister = () => {
    setMobileOpen(false);
    onRegisterClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E5E5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
        >
          {CENTRE_INFO.name}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525252]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#0A0A0A] hover:underline underline-offset-4 decoration-[#0A0A0A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) / menu toggle (mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            Register Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0A0A0A] border border-[#E5E5E5] hover:border-[#0A0A0A] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[#E5E5E5] bg-white px-4 py-5 space-y-1"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="min-h-[44px] flex items-center text-base font-medium text-[#0A0A0A] border-b border-[#F0F0F0] hover:pl-1 transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4">
            <button
              type="button"
              onClick={handleMobileRegister}
              className="w-full min-h-[44px] px-5 py-3 text-sm font-medium text-white bg-[#0A0A0A] hover:bg-[#262626] transition-colors duration-150 cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
