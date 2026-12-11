import React from 'react';
import { X } from 'lucide-react';
import { SLIDES, SlideDefinition } from '../data/presentationData';

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  slide: SlideDefinition;
  onClose: () => void;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  isOpen,
  slide,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed bottom-16 left-6 z-40 w-96 max-w-[90vw] bg-[#0B2241]/95 border border-[#C59B5F]/45 rounded-2xl p-5 shadow-2xl backdrop-blur-md text-[#F8F6F1] space-y-3">
      <div
        dir="ltr"
        className="flex items-center justify-between border-b border-white/10 pb-2.5"
      >
        <div>
          <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
            Speaker Notes · Slide {slide.number} / {String(SLIDES.length).padStart(2, '0')}
          </div>
          <div className="font-heading-en font-bold text-sm text-white mt-0.5">
            {slide.title}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close speaker notes"
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p dir="rtl" className="text-xs text-slate-200 leading-relaxed text-right">
        {slide.speakerNotes}
      </p>
      <div
        dir="ltr"
        className="font-heading-en text-[10.5px] text-slate-400 pt-1.5 border-t border-white/10"
      >
        Shortcuts: Arrow Keys Navigate · G Index · N Notes · F Fullscreen
      </div>
    </div>
  );
};
