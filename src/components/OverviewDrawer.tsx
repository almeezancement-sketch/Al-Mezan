import React from 'react';
import { X } from 'lucide-react';
import { CHAPTERS, SLIDES } from '../data/presentationData';

interface OverviewDrawerProps {
  isOpen: boolean;
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const OverviewDrawer: React.FC<OverviewDrawerProps> = ({
  isOpen,
  currentSlideIndex,
  onSelectSlide,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050D1A]/92 backdrop-blur-md flex flex-col p-6 lg:p-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Presentation Slide Index"
    >
      <div className="max-w-7xl w-full mx-auto space-y-7">
        <div
          dir="ltr"
          className="flex items-center justify-between border-b border-white/10 pb-4"
        >
          <div>
            <div className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Al Mezan Cement · Presentation Index
            </div>
            <h2 className="font-display-en text-3xl font-bold text-[#F8F6F1] mt-1">
              All {SLIDES.length} Slides
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close presentation index"
            className="p-2.5 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:border-[#C59B5F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {CHAPTERS.map((chapter) => {
            const chapterSlides = SLIDES.filter((s) => s.chapter === chapter.id);
            return (
              <div key={chapter.id} className="space-y-3">
                <div
                  dir="ltr"
                  className="flex items-baseline justify-between border-b border-white/10 pb-2"
                >
                  <h3 className="font-heading-en text-base font-bold text-[#DDBB82]">
                    {chapter.label}
                  </h3>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    {chapter.range}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {chapterSlides.map((s) => {
                    const idx = s.id - 1;
                    const isActive = idx === currentSlideIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onSelectSlide(idx);
                          onClose();
                        }}
                        className={`rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between min-h-[120px] ${
                          isActive
                            ? 'bg-[#C59B5F] text-[#07162B] border-[#DDBB82] shadow-lg'
                            : 'bg-[#0B2241]/85 text-[#F8F6F1] border-white/12 hover:border-[#C59B5F]/70'
                        }`}
                      >
                        <div
                          dir="ltr"
                          className="flex items-center justify-between w-full"
                        >
                          <span
                            className={`font-mono-tabular text-xs font-bold ${
                              isActive ? 'text-[#07162B]' : 'text-[#C59B5F]'
                            }`}
                          >
                            {s.number} / {String(SLIDES.length).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-heading-en text-[10px] uppercase tracking-wider ${
                              isActive ? 'text-[#07162B]/80' : 'text-slate-400'
                            }`}
                          >
                            {s.theme}
                          </span>
                        </div>
                        <div className="mt-2.5 w-full space-y-1">
                          <div
                            dir="ltr"
                            className="font-heading-en font-bold text-sm leading-snug text-left"
                          >
                            {s.title}
                          </div>
                          <div
                            dir={/[\u0600-\u06FF]/.test(s.subtitle) ? 'rtl' : 'ltr'}
                            className={`text-[11px] line-clamp-2 ${
                              /[\u0600-\u06FF]/.test(s.subtitle)
                                ? 'text-right'
                                : 'text-left font-heading-en'
                            } ${
                              isActive ? 'text-[#07162B]/85' : 'text-slate-300'
                            }`}
                          >
                            {s.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
