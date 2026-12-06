import React from 'react';

interface RehbarEmblemProps {
  className?: string;
}

/**
 * Monochrome geometric emblem inspired by the open book and fountain pen nib
 * crest at the top of the Rehbar Tuition Centre poster.
 */
export const RehbarEmblem: React.FC<RehbarEmblemProps> = ({ className = 'w-20 h-16' }) => {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle geometric rays */}
      <line x1="60" y1="4" x2="60" y2="12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="37" y1="12" x2="43" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="83" y1="12" x2="77" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="21" y1="28" x2="30" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="99" y1="28" x2="90" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

      {/* Central fountain pen nib */}
      <path
        d="M60 16L69 38L60 56L51 38L60 16Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="60" y1="16" x2="60" y2="36" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="60" cy="39" r="2.25" fill="currentColor" />

      {/* Left open book pages */}
      <path
        d="M57 59C47 47 32 42 14 44L18 72C34 69 47 72 57 80V59Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M57 65C48 55 34 51 19 53"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M57 72C48 63 35 60 21 62"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Right open book pages */}
      <path
        d="M63 59C73 47 88 42 106 44L102 72C86 69 73 72 63 80V59Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M63 65C72 55 86 51 101 53"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M63 72C72 63 85 60 99 62"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Book spine base */}
      <path d="M57 80H63" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};
