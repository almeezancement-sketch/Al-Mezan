import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  LayoutGrid,
  Maximize2,
  Minimize2,
  StickyNote,
} from 'lucide-react';
import {
  CAMPAIGN_PLANNING_START_INDEX,
  CHAPTERS,
  ChapterId,
  DIGITAL_PLATFORM_START_INDEX,
  ORIGINAL_SLIDES,
  RECOMMENDATIONS_START_INDEX,
  SLIDES,
} from './data/presentationData';
import { MorphBackground } from './components/MorphBackground';
import { SlideRenderer } from './components/SlideRenderer';
import { OverviewDrawer } from './components/OverviewDrawer';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import { GoogleSlidesModal } from './components/GoogleSlidesModal';

const STAGE_WIDTH = 1280;
const STAGE_HEIGHT = 720;

const CHAPTER_START_SLIDE: Record<ChapterId, number> = {
  introduction: 0,
  foundation: 5,
  strategy: 7,
  tactics: 8,
  measurement: 14,
  execution: 16,
  'social-media': ORIGINAL_SLIDES.length,
  recommendations: RECOMMENDATIONS_START_INDEX,
  'campaign-planning': CAMPAIGN_PLANNING_START_INDEX,
  'digital-platform': DIGITAL_PLATFORM_START_INDEX,
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isGoogleSlidesOpen, setIsGoogleSlidesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);

  const currentSlide = SLIDES[currentIndex];
  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts
    }
  }, []);

  useEffect(() => {
    const el = stageWrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const padX = isFullscreen ? 0 : 24;
      const padY = isFullscreen ? 0 : 16;
      const availW = Math.max(320, rect.width - padX);
      const availH = Math.max(180, rect.height - padY);
      const scale = Math.min(availW / STAGE_WIDTH, availH / STAGE_HEIGHT);
      setStageScale(scale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'VIDEO' ||
        target?.isContentEditable;
      if (isInput) return;

      if (e.key === 'Escape') {
        setIsOverviewOpen(false);
        setIsGoogleSlidesOpen(false);
        setIsNotesOpen(false);
        return;
      }

      if (isOverviewOpen || isGoogleSlidesOpen) return;

      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        (e.key === ' ' && target?.tagName !== 'BUTTON')
      ) {
        e.preventDefault();
        nextSlide();
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageUp'
      ) {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key === 'g' || e.key === 'G') {
        setIsOverviewOpen((v) => !v);
      } else if (e.key === 'n' || e.key === 'N') {
        setIsNotesOpen((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    goToSlide,
    isGoogleSlidesOpen,
    isOverviewOpen,
    nextSlide,
    prevSlide,
    toggleFullscreen,
  ]);

  return (
    <div className="h-screen w-screen bg-[#040B16] text-[#F8F6F1] flex flex-col overflow-hidden select-none">
      {/* Top Progress Bar */}
      <div dir="ltr" className="h-[3px] w-full bg-[#0B2241] shrink-0">
        <motion.div
          className="h-full bg-gradient-to-r from-[#C59B5F] to-[#DDBB82]"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Main 16:9 Presentation Stage Container */}
      <main
        ref={stageWrapperRef}
        className="flex-1 min-h-0 w-full flex items-center justify-center relative overflow-hidden"
      >
        <div
          style={{
            width: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            transform: `scale(${stageScale})`,
            transformOrigin: 'center center',
          }}
          className="relative shrink-0 rounded-xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.7)] border border-[#C59B5F]/20"
        >
          {/* Persistent Morphing Architectural Canvas */}
          <MorphBackground
            morph={currentSlide.morph}
            theme={currentSlide.theme}
          />

          {/* Active Slide Content with Smooth Morph Entrance */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction > 0 ? 32 : -32,
                scale: 0.992,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: direction > 0 ? -32 : 32,
                scale: 0.992,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full h-full"
            >
              <SlideRenderer
                slide={currentSlide}
                onNavigateSlide={goToSlide}
                onOpenGoogleSlides={() => setIsGoogleSlidesOpen(true)}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Presentation Control Bar (English headings/controls matching mandatory heading rule) */}
      <footer
        dir="ltr"
        className="h-14 bg-[#07162B] border-t border-white/10 px-4 lg:px-6 flex items-center justify-between gap-4 shrink-0 z-30"
      >
        {/* Chapter Quick-Jump Links */}
        <nav
          className="hidden xl:flex items-center gap-1 min-w-0 overflow-x-auto"
          aria-label="Presentation Chapters"
        >
          {CHAPTERS.map((chap) => {
            const isActive = currentSlide.chapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => goToSlide(CHAPTER_START_SLIDE[chap.id])}
                className={`px-2.5 py-1.5 rounded-md font-heading-en text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C59B5F]/20 text-[#DDBB82] border border-[#C59B5F]/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {chap.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile/Tablet Chapter Label */}
        <div className="xl:hidden font-heading-en text-xs text-[#DDBB82] font-medium truncate">
          {currentSlide.chapterLabel}
        </div>

        {/* Center Slide Navigation Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentIndex === 0}
            aria-label="Previous slide"
            title="Previous Slide"
            className="p-2 rounded-lg border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsOverviewOpen(true)}
            title="Open Slide Index (G)"
            className="px-3.5 py-1.5 rounded-lg bg-[#0B2241] border border-white/15 hover:border-[#C59B5F]/60 font-mono-tabular text-xs text-[#F8F6F1] transition-colors cursor-pointer whitespace-nowrap"
          >
            {currentSlide.number} / {String(SLIDES.length).padStart(2, '0')}
          </button>

          <button
            type="button"
            onClick={nextSlide}
            disabled={currentIndex === SLIDES.length - 1}
            aria-label="Next slide"
            title="Next Slide"
            className="p-2 rounded-lg border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Presenter Tools & Google Slides Integration */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsOverviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 font-heading-en text-xs text-slate-200 hover:text-white hover:border-[#C59B5F]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#C59B5F]" />
            <span className="hidden sm:inline">Index</span>
          </button>

          <button
            type="button"
            onClick={() => setIsNotesOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-heading-en text-xs transition-colors cursor-pointer whitespace-nowrap ${
              isNotesOpen
                ? 'bg-[#C59B5F]/20 border-[#C59B5F] text-[#DDBB82]'
                : 'border-white/15 text-slate-200 hover:text-white hover:border-[#C59B5F]/60'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5 text-[#C59B5F]" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            type="button"
            onClick={() => setIsGoogleSlidesOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-xs hover:bg-[#DDBB82] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Google Slides</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title="Fullscreen (F)"
            className="p-2 rounded-lg border border-white/15 text-slate-200 hover:text-white hover:border-[#C59B5F]/60 transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <OverviewDrawer
        isOpen={isOverviewOpen}
        currentSlideIndex={currentIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />

      <SpeakerNotesDrawer
        isOpen={isNotesOpen}
        slide={currentSlide}
        onClose={() => setIsNotesOpen(false)}
      />

      <GoogleSlidesModal
        isOpen={isGoogleSlidesOpen}
        onClose={() => setIsGoogleSlidesOpen(false)}
      />
    </div>
  );
}
