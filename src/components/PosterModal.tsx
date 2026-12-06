import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CENTRE_INFO } from '../data/posterData';
import { RehbarEmblem } from './RehbarEmblem';

interface PosterModalProps {
  open: boolean;
  onClose: () => void;
}

export const PosterModal: React.FC<PosterModalProps> = ({ open, onClose }) => {
  const [monochromeMode, setMonochromeMode] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white border border-[#0A0A0A] overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="poster-modal-title" className="font-display text-lg sm:text-xl font-bold text-[#0A0A0A]">
              {CENTRE_INFO.name} — Official Poster
            </h2>
            <p className="text-xs text-[#525252] mt-0.5">
              Classes Start From {CENTRE_INFO.startDate} · {CENTRE_INFO.venue}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Poster preview mode"
              className="inline-flex items-center p-1 bg-[#F5F5F5] border border-[#E5E5E5]"
            >
              <button
                type="button"
                onClick={() => setMonochromeMode(true)}
                aria-pressed={monochromeMode}
                className={`min-h-[34px] px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  monochromeMode ? 'bg-[#0A0A0A] text-white' : 'text-[#525252] hover:text-[#0A0A0A]'
                }`}
              >
                B&amp;W Print
              </button>
              <button
                type="button"
                onClick={() => setMonochromeMode(false)}
                aria-pressed={!monochromeMode}
                className={`min-h-[34px] px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  !monochromeMode ? 'bg-[#0A0A0A] text-white' : 'text-[#525252] hover:text-[#0A0A0A]'
                }`}
              >
                Original
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close poster preview"
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E5E5E5] text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-[#F7F7F7] overflow-y-auto flex items-center justify-center">
          {imageError ? (
            <div className="w-full py-16 px-6 bg-white border border-[#E5E5E5] text-center flex flex-col items-center gap-3">
              <RehbarEmblem className="w-16 h-12 text-[#0A0A0A]" />
              <p className="font-display text-xl font-semibold text-[#0A0A0A]">
                {CENTRE_INFO.name}
              </p>
              <p className="text-sm text-[#525252]">
                {CENTRE_INFO.tagline} · Classes Start From {CENTRE_INFO.startDate}
              </p>
            </div>
          ) : (
            <img
              src={CENTRE_INFO.posterImagePath}
              alt="Official Rehbar Tuition Centre promotional poster showing subjects, teachers, monthly fees, venue, and contact numbers"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`w-full h-auto max-h-[72vh] object-contain border border-[#E5E5E5] transition-all duration-200 ${
                monochromeMode ? 'grayscale contrast-125' : ''
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
