import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import QRCode from 'qrcode';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  Compass,
  ExternalLink,
  FolderKanban,
  GitBranch,
  Home,
  LayoutDashboard,
  Layers,
  Maximize2,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  DigitalPlatformLayoutType,
  PRESENTATION_CONTENT,
  SLIDES,
  SlideDefinition,
} from '../data/presentationData';
import { BrandMark } from './BrandMark';

const EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_SLIDES = String(SLIDES.length).padStart(2, '0');

const ENGLISH_TERMS_REGEX =
  /(AL MEZAN|Landing Page|Main Website|Smart Selector|Build Calculator|Cement IQ|Cement 101|Buy \/ Request|Professional Selector|Project Workspace|Risk Radar|What-If Simulator|Supply & Orders|Quality Passport|Technical Hub|Site Support|Company Dashboard|B2C|B2B|QR Code)/g;

const BidiText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = text.split(ENGLISH_TERMS_REGEX);
  return (
    <span dir="rtl" className={className}>
      {parts.map((part, idx) => {
        const isLtr =
          /^[A-Za-z0-9&/\-\s]+$/.test(part) && /[A-Za-z0-9]/.test(part);
        return isLtr ? (
          <span
            key={idx}
            className="ltr-inline font-semibold text-[#DDBB82]"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        );
      })}
    </span>
  );
};

interface PlatformHeaderProps {
  slide: SlideDefinition;
  subtitle: string;
  badge?: {
    label: string;
    tone: 'gold' | 'blue' | 'emerald';
  };
  rightAction?: React.ReactNode;
}

const PlatformHeader: React.FC<PlatformHeaderProps> = ({
  slide,
  subtitle,
  badge,
  rightAction,
}) => {
  const badgeClasses =
    badge?.tone === 'blue'
      ? 'bg-[#5B8DEF]/15 border border-[#5B8DEF]/50 text-[#93C5FD]'
      : badge?.tone === 'emerald'
        ? 'bg-emerald-500/15 border border-emerald-400/50 text-emerald-200'
        : 'bg-[#C59B5F]/18 border border-[#DDBB82]/60 text-[#DDBB82]';

  return (
    <div className="flex items-start justify-between gap-6 shrink-0">
      <div className="max-w-4xl text-left" dir="ltr">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center gap-3 mb-1"
        >
          <span className="font-heading-en text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
            {slide.kicker}
          </span>
          {badge && (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-heading-en text-[10px] font-bold uppercase tracking-[0.14em] ${badgeClasses}`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{badge.label}</span>
            </span>
          )}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.04, ease: EASE }}
          className="font-display-en text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.06] text-[#F8F6F1] text-balance"
        >
          {slide.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.09, ease: EASE }}
          className="flex items-center gap-3 mt-1.5"
        >
          <span className="w-8 h-[2px] bg-[#C59B5F] shrink-0" />
          <p className="font-heading-en text-sm lg:text-[15px] font-semibold text-[#DDBB82] tracking-wide">
            {subtitle}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="flex items-center gap-3 shrink-0"
      >
        {rightAction}
        <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82]">
          {slide.number} / {TOTAL_SLIDES}
        </span>
        <BrandMark variant="compact" dark />
      </motion.div>
    </div>
  );
};

interface ScreenshotLightboxItem {
  title: string;
  subtitle: string;
  src: string;
}

const ScreenshotLightbox: React.FC<{
  item: ScreenshotLightboxItem | null;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <AnimatePresence>
    {item && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 z-40 bg-[#040B16]/94 backdrop-blur-sm rounded-xl flex flex-col justify-between p-5"
      >
        <div
          dir="ltr"
          className="flex items-center justify-between border-b border-white/10 pb-3"
        >
          <div>
            <div className="font-heading-en text-sm font-bold text-[#F8F6F1]">
              {item.title}
            </div>
            <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
              {item.subtitle}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-white/20 text-xs font-heading-en text-white hover:border-[#C59B5F] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        <div className="flex-1 min-h-0 flex items-center justify-center py-3">
          <div className="w-full h-full flex items-center justify-center bg-[#061326] border border-white/15 rounded-xl p-3 overflow-hidden">
            <img
              src={item.src}
              alt={item.title}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const QrCodeSvg: React.FC<{ value: string; label: string }> = ({
  value,
  label,
}) => {
  const { size, pathData } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const data = qr.modules.data;
    const parts: string[] = [];
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (data[r * count + c]) {
          parts.push(`M${c},${r}h1v1h-1z`);
        }
      }
    }
    return { size: count, pathData: parts.join('') };
  }, [value]);

  const quiet = 3;
  const viewBoxSize = size + quiet * 2;

  return (
    <svg
      viewBox={`-${quiet} -${quiet} ${viewBoxSize} ${viewBoxSize}`}
      className="w-full h-full block"
      role="img"
      aria-label={`QR Code for ${label}: ${value}`}
      shapeRendering="crispEdges"
    >
      <rect
        x={-quiet}
        y={-quiet}
        width={viewBoxSize}
        height={viewBoxSize}
        fill="#FFFFFF"
      />
      <path d={pathData} fill="#07162B" />
    </svg>
  );
};

interface DigitalPlatformSlideProps {
  slide: SlideDefinition;
  layoutType: DigitalPlatformLayoutType;
}

export const DigitalPlatformSlide: React.FC<DigitalPlatformSlideProps> = ({
  slide,
  layoutType,
}) => {
  const [lightbox, setLightbox] = useState<ScreenshotLightboxItem | null>(null);
  const dp = PRESENTATION_CONTENT.digitalPlatform;

  switch (layoutType) {
    /* -------------------------------------------------------------------- */
    /* SLIDE 45 — LANDING PAGE SHOWCASE (VISUAL PRESENTATION ONLY)          */
    /* -------------------------------------------------------------------- */
    case 'platform-landing-showcase': {
      const lp = dp.landingShowcase;
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-7">
          <PlatformHeader
            slide={slide}
            subtitle={lp.subtitle}
            badge={{ label: 'Landing Page · Brand Gateway', tone: 'gold' }}
            rightAction={
              <a
                href={dp.landingPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/50 text-[#DDBB82] hover:bg-[#C59B5F] hover:text-[#07162B] font-heading-en font-semibold text-[11px] transition-colors whitespace-nowrap"
              >
                <span>Open Landing Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            }
          />

          {/* Multi-Section Visual Browser Layout (Minimal Text) */}
          <div
            dir="ltr"
            className="grid grid-cols-12 gap-5 flex-1 min-h-0 my-4"
          >
            {/* Primary Hero Screenshot (8 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="col-span-8 bg-[#0B2241]/92 border border-[#C59B5F]/45 rounded-2xl p-3 flex flex-col justify-between shadow-2xl min-h-0"
            >
              <div className="flex items-center justify-between px-2 pb-2.5 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C59B5F]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 font-mono-tabular text-[11px] text-slate-300 bg-[#061326] border border-white/10 rounded-md px-2.5 py-0.5">
                    {dp.landingPageUrl}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'AL MEZAN Landing Page — Hero View',
                      subtitle: dp.landingPageUrl,
                      src: dp.screenshots.landingHero,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[11px] font-heading-en font-semibold text-[#DDBB82] hover:text-white cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'AL MEZAN Landing Page — Hero View',
                    subtitle: dp.landingPageUrl,
                    src: dp.screenshots.landingHero,
                  })
                }
                aria-label="Zoom AL MEZAN Landing Page hero screenshot"
                className="group relative flex-1 min-h-0 w-full mt-2.5 rounded-xl overflow-hidden bg-[#061326] border border-white/12 hover:border-[#C59B5F] transition-colors cursor-pointer"
              >
                <img
                  src={dp.screenshots.landingHero}
                  alt="AL MEZAN Cement Landing Page Hero Design"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-[#061326]/90 border border-[#C59B5F]/40 font-heading-en text-[10.5px] font-semibold text-[#DDBB82]">
                  Hero · Visual Brand Identity
                </div>
              </button>
            </motion.div>

            {/* Secondary Stacked Visual Sections (4 cols) */}
            <div className="col-span-4 flex flex-col gap-4 min-h-0">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                className="flex-1 min-h-0 bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/55 rounded-2xl p-3 flex flex-col justify-between shadow-xl transition-colors"
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/10 shrink-0">
                  <span className="font-heading-en text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDBB82]">
                    01 · Material Identity
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-[#C59B5F]" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'AL MEZAN Landing Page — Material Study',
                      subtitle: dp.landingPageUrl,
                      src: dp.screenshots.landingSection2,
                    })
                  }
                  className="flex-1 min-h-0 w-full mt-2 rounded-xl overflow-hidden bg-[#061326] border border-white/10 cursor-pointer"
                >
                  <img
                    src={dp.screenshots.landingSection2}
                    alt="AL MEZAN Landing Page Substance Section"
                    className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                className="flex-1 min-h-0 bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/55 rounded-2xl p-3 flex flex-col justify-between shadow-xl transition-colors"
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/10 shrink-0">
                  <span className="font-heading-en text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDBB82]">
                    02 · Gateway Entry
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-[#C59B5F]" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'AL MEZAN Landing Page — Digital Gateway',
                      subtitle: dp.landingPageUrl,
                      src: dp.screenshots.landingSection3,
                    })
                  }
                  className="flex-1 min-h-0 w-full mt-2 rounded-xl overflow-hidden bg-[#061326] border border-white/10 cursor-pointer"
                >
                  <img
                    src={dp.screenshots.landingSection3}
                    alt="AL MEZAN Landing Page Gateway Section"
                    className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
              </motion.div>
            </div>
          </div>

          {/* Minimal Footer Distinction */}
          <div
            dir="rtl"
            className="text-[11.5px] text-slate-300 text-right border-t border-white/10 pt-2.5 flex items-center justify-between shrink-0"
          >
            <span>
              <BidiText text={lp.captionAr} />
            </span>
            <span className="font-heading-en text-[10.5px] text-[#C59B5F] font-semibold ltr-inline shrink-0 mr-4">
              Visual Brand Gateway · Distinct from Main Website
            </span>
          </div>

          <ScreenshotLightbox
            item={lightbox}
            onClose={() => setLightbox(null)}
          />
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 46 — DIGITAL PLATFORM OVERVIEW                                 */
    /* -------------------------------------------------------------------- */
    case 'platform-overview': {
      const ov = dp.overview;
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <PlatformHeader
            slide={slide}
            subtitle={ov.subtitle}
            badge={{ label: 'Main Website · Dual Experience', tone: 'gold' }}
            rightAction={
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'AL MEZAN Main Website — Home',
                    subtitle: dp.mainWebsiteUrl,
                    src: dp.screenshots.websiteHome,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/50 text-[#DDBB82] hover:border-[#DDBB82] hover:text-white font-heading-en font-semibold text-[11px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Website</span>
              </button>
            }
          />

          {/* 12-Col Architecture: B2C Track | Live Platform Selector Switch | B2B Track */}
          <div
            dir="ltr"
            className="grid grid-cols-12 gap-5 flex-1 min-h-0 my-5 items-stretch"
          >
            {/* B2C Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="col-span-4 bg-[#0B2241]/92 border border-[#C59B5F]/55 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C59B5F] via-[#DDBB82] to-transparent" />
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#07162B] border border-[#C59B5F]/55 flex items-center justify-center shrink-0">
                    <Home className="w-5 h-5 text-[#DDBB82]" />
                  </div>
                  <span className="font-mono-tabular text-xs font-bold px-2.5 py-1 rounded-md bg-[#C59B5F]/20 text-[#DDBB82]">
                    B2C
                  </span>
                </div>

                <div className="font-heading-en text-[10.5px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold mb-1">
                  {ov.b2c.tag}
                </div>
                <h3 className="font-heading-en text-xl font-bold text-[#F8F6F1] leading-snug mb-4">
                  {ov.b2c.title}
                </h3>

                <p
                  dir="rtl"
                  className="text-sm lg:text-[15.5px] text-slate-200 leading-[1.82] text-right"
                >
                  {ov.b2c.description}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-heading-en text-[#DDBB82]">
                <span>Quick Match · Easy Planning</span>
                <span className="font-mono-tabular text-[#C59B5F]">01</span>
              </div>
            </motion.div>

            {/* Center: Real Website Adaptive Switch Screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.52, delay: 0.14, ease: EASE }}
              className="col-span-4 bg-[#061326]/95 border border-white/15 rounded-2xl p-4 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#C59B5F]" />
                  <span className="font-heading-en text-[11px] font-bold uppercase tracking-[0.16em] text-[#DDBB82]">
                    Adaptive Platform Core
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: 'Main Website — Quick Mode vs Professional Mode',
                      subtitle: dp.mainWebsiteUrl,
                      src: dp.screenshots.websiteSelector,
                    })
                  }
                  className="text-[#C59B5F] hover:text-[#DDBB82] cursor-pointer"
                  aria-label="Zoom Website Selector screenshot"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'Main Website — Quick Mode vs Professional Mode',
                    subtitle: dp.mainWebsiteUrl,
                    src: dp.screenshots.websiteSelector,
                  })
                }
                className="relative flex-1 min-h-0 rounded-xl overflow-hidden bg-[#07162B] border border-white/12 hover:border-[#C59B5F] transition-colors cursor-pointer"
              >
                <img
                  src={dp.screenshots.websiteSelector}
                  alt="AL MEZAN Website Selector showing Quick Mode for B2C and Professional Mode for B2B"
                  className="w-full h-full object-cover object-center"
                />
              </button>

              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-heading-en text-slate-300">
                <span className="text-[#DDBB82] font-semibold">
                  Quick Mode (B2C)
                </span>
                <span className="text-slate-500">↔</span>
                <span className="text-[#93C5FD] font-semibold">
                  Professional Mode (B2B)
                </span>
              </div>
            </motion.div>

            {/* B2B Card */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
              className="col-span-4 bg-[#0B2241]/92 border border-[#5B8DEF]/50 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#5B8DEF] via-[#93C5FD] to-transparent" />
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#07162B] border border-[#5B8DEF]/50 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-[#93C5FD]" />
                  </div>
                  <span className="font-mono-tabular text-xs font-bold px-2.5 py-1 rounded-md bg-[#5B8DEF]/20 text-[#93C5FD]">
                    B2B
                  </span>
                </div>

                <div className="font-heading-en text-[10.5px] uppercase tracking-[0.18em] text-[#93C5FD] font-semibold mb-1">
                  {ov.b2b.tag}
                </div>
                <h3 className="font-heading-en text-xl font-bold text-[#F8F6F1] leading-snug mb-4">
                  {ov.b2b.title}
                </h3>

                <p
                  dir="rtl"
                  className="text-sm lg:text-[15.5px] text-slate-200 leading-[1.82] text-right"
                >
                  {ov.b2b.description}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-heading-en text-[#93C5FD]">
                <span>Technical · Operational Control</span>
                <span className="font-mono-tabular text-[#93C5FD]">02</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Adaptive Explanation Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.25, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/55 rounded-2xl px-6 py-3.5 flex items-center justify-between gap-6 shadow-xl shrink-0"
          >
            <div className="flex items-center gap-3 shrink-0 pr-5 border-r border-[#C59B5F]/30">
              <Users className="w-5 h-5 text-[#DDBB82]" />
              <span className="font-heading-en text-xs font-bold uppercase tracking-[0.18em] text-[#DDBB82]">
                Adaptive Design
              </span>
            </div>
            <p
              dir="rtl"
              className="flex-1 text-sm font-medium text-[#F8F6F1] leading-[1.68] text-right"
            >
              <BidiText text={ov.adaptiveNoteAr} />
            </p>
          </motion.div>

          <ScreenshotLightbox
            item={lightbox}
            onClose={() => setLightbox(null)}
          />
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 47 — B2C: MAKING CONSTRUCTION EASIER                           */
    /* -------------------------------------------------------------------- */
    case 'platform-b2c': {
      const b2c = dp.b2cSlide;
      const icons = [Compass, Calculator, BookOpen, ShoppingBag];

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-7">
          <PlatformHeader
            slide={slide}
            subtitle={b2c.subtitle}
            badge={{ label: 'B2C Experience · Individuals', tone: 'gold' }}
            rightAction={
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'Main Website B2C Tool — Build Calculator',
                    subtitle: dp.mainWebsiteUrl,
                    src: dp.screenshots.websiteCalculator,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/50 text-[#DDBB82] hover:border-[#DDBB82] hover:text-white font-heading-en font-semibold text-[11px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>View B2C Screen</span>
              </button>
            }
          />

          {/* 2x2 Grid: Problem -> Solution -> Benefit */}
          <div
            dir="ltr"
            className="grid grid-cols-2 gap-4 flex-1 min-h-0 my-3.5"
          >
            {b2c.features.map((feat, idx) => {
              const Icon = icons[idx] || Compass;
              return (
                <motion.div
                  key={feat.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 + idx * 0.06,
                    ease: EASE,
                  }}
                  className="bg-[#0B2241]/92 border border-[#C59B5F]/35 hover:border-[#C59B5F]/75 rounded-2xl p-4.5 flex flex-col justify-between shadow-xl relative overflow-hidden transition-colors"
                >
                  <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#C59B5F] via-[#DDBB82]/60 to-transparent" />

                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#07162B] border border-[#C59B5F]/50 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#DDBB82]" />
                      </div>
                      <h3 className="font-heading-en text-base lg:text-[17px] font-bold text-[#F8F6F1]">
                        {feat.heading}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-xs font-bold text-[#DDBB82]">
                      {feat.index}
                    </span>
                  </div>

                  {/* Problem -> Solution -> Benefit Structured Rows */}
                  <div dir="rtl" className="space-y-2 text-right my-auto">
                    <div className="bg-[#07162B]/90 border border-amber-400/20 rounded-lg px-3 py-1.5 flex items-start gap-2.5">
                      <span className="text-[11px] font-bold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        المشكلة
                      </span>
                      <p className="text-xs lg:text-[12.5px] text-slate-300 leading-[1.52]">
                        {feat.problem}
                      </p>
                    </div>

                    <div className="bg-[#07162B]/90 border border-[#C59B5F]/30 rounded-lg px-3 py-1.5 flex items-start gap-2.5">
                      <span className="text-[11px] font-bold text-[#DDBB82] bg-[#C59B5F]/20 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        الحل
                      </span>
                      <p className="text-xs lg:text-[12.5px] text-[#F8F6F1] font-medium leading-[1.52]">
                        {feat.solution}
                      </p>
                    </div>

                    <div className="bg-[#07162B]/90 border border-emerald-400/25 rounded-lg px-3 py-1.5 flex items-start gap-2.5">
                      <span className="text-[11px] font-bold text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded shrink-0 mt-0.5">
                        الفائدة
                      </span>
                      <p className="text-xs lg:text-[12.5px] text-slate-200 leading-[1.52]">
                        {feat.benefit}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* B2C Value Conclusion Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.28, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/60 rounded-2xl px-6 py-3 flex items-center justify-between gap-6 shadow-xl shrink-0"
          >
            <div className="flex items-center gap-2.5 shrink-0 pr-5 border-r border-[#C59B5F]/30">
              <Home className="w-4 h-4 text-[#DDBB82]" />
              <span className="font-heading-en text-xs font-bold uppercase tracking-[0.18em] text-[#DDBB82]">
                B2C Value
              </span>
            </div>
            <p
              dir="rtl"
              className="flex-1 text-xs lg:text-[13.5px] font-medium text-[#F8F6F1] leading-[1.62] text-right"
            >
              {b2c.valueSummary}
            </p>
          </motion.div>

          <ScreenshotLightbox
            item={lightbox}
            onClose={() => setLightbox(null)}
          />
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 48 — B2B: SMARTER PROJECT MANAGEMENT                           */
    /* -------------------------------------------------------------------- */
    case 'platform-b2b': {
      const b2b = dp.b2bSlide;
      const icons = [
        Compass,
        FolderKanban,
        Activity,
        GitBranch,
        Truck,
        ShieldCheck,
        BookOpen,
        Wrench,
        LayoutDashboard,
      ];

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-7">
          <PlatformHeader
            slide={slide}
            subtitle={b2b.subtitle}
            badge={{ label: 'B2B Experience · Professionals', tone: 'blue' }}
            rightAction={
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'Main Website B2B Hub — Technical Hub',
                    subtitle: dp.mainWebsiteUrl,
                    src: dp.screenshots.websiteTechnical,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#5B8DEF]/50 text-[#93C5FD] hover:border-[#93C5FD] hover:text-white font-heading-en font-semibold text-[11px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>View B2B Screen</span>
              </button>
            }
          />

          {/* 3x3 Balanced Grid for the 9 Actual B2B Features */}
          <div
            dir="ltr"
            className="grid grid-cols-3 gap-3.5 flex-1 min-h-0 my-3.5"
          >
            {b2b.features.map((feat, idx) => {
              const Icon = icons[idx] || Building2;
              return (
                <motion.div
                  key={feat.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.04 + idx * 0.035,
                    ease: EASE,
                  }}
                  className="bg-[#0B2241]/92 border border-white/15 hover:border-[#5B8DEF]/65 rounded-xl px-4 py-3 flex flex-col justify-between shadow-lg relative overflow-hidden transition-colors"
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#5B8DEF]/80 via-[#C59B5F]/50 to-transparent" />
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#07162B] border border-[#5B8DEF]/45 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-[#93C5FD]" />
                      </div>
                      <h3 className="font-heading-en text-[13.5px] font-bold text-[#F8F6F1] truncate">
                        {feat.heading}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-[11px] font-bold text-[#C59B5F] shrink-0">
                      {feat.index}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    className="text-xs lg:text-[12.5px] text-slate-200 leading-[1.58] text-right my-auto"
                  >
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* B2B Value Conclusion Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.32, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#5B8DEF]/55 rounded-2xl px-6 py-3 flex items-center justify-between gap-6 shadow-xl shrink-0"
          >
            <div className="flex items-center gap-2.5 shrink-0 pr-5 border-r border-[#5B8DEF]/35">
              <Building2 className="w-4 h-4 text-[#93C5FD]" />
              <span className="font-heading-en text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                B2B Value
              </span>
            </div>
            <p
              dir="rtl"
              className="flex-1 text-xs lg:text-[13.5px] font-medium text-[#F8F6F1] leading-[1.62] text-right"
            >
              {b2b.valueSummary}
            </p>
          </motion.div>

          <ScreenshotLightbox
            item={lightbox}
            onClose={() => setLightbox(null)}
          />
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 49 — THE VALUE WE CREATE                                       */
    /* -------------------------------------------------------------------- */
    case 'platform-value': {
      const val = dp.valueSlide;
      const groupIcons = [Home, Building2, ShieldCheck];

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <PlatformHeader slide={slide} subtitle={val.subtitle} />

          {/* Visual Ecosystem Flow Bar Connecting B2C + B2B -> AL MEZAN */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            dir="ltr"
            className="bg-[#061326]/92 border border-[#C59B5F]/35 rounded-xl px-6 py-2.5 mt-4 mb-4 flex items-center justify-between gap-4 shrink-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DDBB82]" />
              <span className="font-heading-en text-xs font-bold text-[#DDBB82]">
                For B2C (Ease &amp; Clarity)
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#C59B5F]/75" />
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#93C5FD]" />
              <span className="font-heading-en text-xs font-bold text-[#93C5FD]">
                For B2B (Control &amp; Decisions)
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#C59B5F]/75" />
            <div className="flex items-center gap-2.5 px-3 py-1 rounded-lg bg-[#C59B5F]/15 border border-[#C59B5F]/50">
              <Sparkles className="w-3.5 h-3.5 text-[#DDBB82]" />
              <span className="font-heading-en text-xs font-bold text-[#F8F6F1]">
                For AL MEZAN (Trust &amp; Long-Term Value)
              </span>
            </div>
          </motion.div>

          {/* 3 Connected Value Pillars */}
          <div
            dir="ltr"
            className="grid grid-cols-3 gap-5 flex-1 min-h-0 mb-4"
          >
            {val.groups.map((group, idx) => {
              const Icon = groupIcons[idx] || Sparkles;
              const isMezan = group.key === 'mezan';
              const isB2b = group.key === 'b2b';

              return (
                <motion.div
                  key={group.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.1 + idx * 0.08,
                    ease: EASE,
                  }}
                  className={`rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden ${
                    isMezan
                      ? 'bg-gradient-to-b from-[#102B51] to-[#0B2241] border-2 border-[#C59B5F]/70'
                      : isB2b
                        ? 'bg-[#0B2241]/92 border border-[#5B8DEF]/40'
                        : 'bg-[#0B2241]/92 border border-white/18'
                  }`}
                >
                  <div
                    className={`absolute top-0 inset-x-0 h-[3px] ${
                      isMezan
                        ? 'bg-gradient-to-r from-[#C59B5F] via-[#DDBB82] to-[#C59B5F]'
                        : isB2b
                          ? 'bg-gradient-to-r from-[#5B8DEF] via-[#93C5FD] to-transparent'
                          : 'bg-gradient-to-r from-[#DDBB82] via-[#C59B5F] to-transparent'
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isB2b
                              ? 'bg-[#07162B] border border-[#5B8DEF]/50'
                              : 'bg-[#07162B] border border-[#C59B5F]/50'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              isB2b ? 'text-[#93C5FD]' : 'text-[#DDBB82]'
                            }`}
                          />
                        </div>
                        <div>
                          <div className="font-heading-en text-[10px] uppercase tracking-[0.16em] text-slate-400">
                            {group.subheading}
                          </div>
                          <h3 className="font-heading-en text-xl font-bold text-[#F8F6F1]">
                            {group.heading}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`font-mono-tabular text-xs font-bold ${
                          isB2b ? 'text-[#93C5FD]' : 'text-[#DDBB82]'
                        }`}
                      >
                        {group.index}
                      </span>
                    </div>

                    <ul dir="rtl" className="space-y-3 text-right">
                      {group.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="bg-[#061326]/75 border border-white/10 rounded-xl px-4 py-2.5 flex items-start gap-2.5 text-[13.5px] lg:text-[14px] text-[#F8F6F1] leading-[1.62]"
                        >
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 mt-2 ${
                              isB2b ? 'bg-[#93C5FD]' : 'bg-[#C59B5F]'
                            }`}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10.5px] font-heading-en text-slate-400">
                    <span
                      className={
                        isB2b
                          ? 'text-[#93C5FD] font-semibold'
                          : 'text-[#DDBB82] font-semibold'
                      }
                    >
                      {isMezan
                        ? 'Shared Ecosystem Impact'
                        : isB2b
                          ? 'Operational & Technical Value'
                          : 'Clarity & Accessibility Value'}
                    </span>
                    <span className="font-mono-tabular">{group.index}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div
            dir="rtl"
            className="text-[11.5px] text-slate-300 text-right border-t border-white/10 pt-2.5 flex items-center justify-between shrink-0"
          >
            <span>
              منظومة قيمة مترابطة تمنح الأفراد والمحترفين تجربة أكثر وضوحًا وتنظيمًا، وتعزز ثقة العملاء في علامة أسمنت الميزان.
            </span>
            <span className="font-heading-en text-[10.5px] text-[#C59B5F] font-semibold ltr-inline shrink-0 mr-4">
              Connected Digital Value
            </span>
          </div>
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 50 — EXPLORE AL MEZAN (FINAL SLIDE WITH CLICKABLE LINKS & QR)  */
    /* -------------------------------------------------------------------- */
    case 'platform-explore': {
      const exp = dp.exploreSlide;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-7">
          <PlatformHeader
            slide={slide}
            subtitle={exp.subtitle}
            badge={{ label: 'Final Slide · Live Access', tone: 'gold' }}
          />

          {/* Balanced Two-Platform Showcase with Clickable Links & Scannable QR Codes */}
          <div
            dir="ltr"
            className="grid grid-cols-2 gap-6 flex-1 min-h-0 my-4"
          >
            {exp.platforms.map((plat, idx) => {
              const isWebsite = plat.id === 'main-website';
              return (
                <motion.div
                  key={plat.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.08,
                    ease: EASE,
                  }}
                  className={`rounded-2xl p-5 flex flex-col justify-between shadow-2xl relative overflow-hidden ${
                    isWebsite
                      ? 'bg-gradient-to-b from-[#102B51] to-[#0B2241] border-2 border-[#C59B5F]/70'
                      : 'bg-[#0B2241]/95 border border-[#C59B5F]/45'
                  }`}
                >
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C59B5F] via-[#DDBB82] to-transparent" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3 shrink-0">
                    <div>
                      <div className="font-heading-en text-[10.5px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
                        {plat.badge}
                      </div>
                      <h3 className="font-display-en text-2xl font-bold text-[#F8F6F1] mt-0.5">
                        {plat.label}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-xs font-bold px-2.5 py-1 rounded-md bg-[#07162B] border border-[#C59B5F]/45 text-[#DDBB82]">
                      {plat.index}
                    </span>
                  </div>

                  {/* Middle Row: Real Screenshot Preview + Scannable QR Code */}
                  <div className="grid grid-cols-12 gap-4 items-center flex-1 min-h-0 my-1">
                    <div className="col-span-7 h-full min-h-[155px] rounded-xl overflow-hidden bg-[#061326] border border-white/15 relative">
                      <img
                        src={plat.screenshot}
                        alt={`${plat.label} preview`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="col-span-5 flex flex-col items-center justify-center bg-[#061326]/95 border border-[#C59B5F]/45 rounded-xl p-3 h-full">
                      <div className="w-[126px] h-[126px] rounded-lg overflow-hidden bg-white p-1 shadow-md">
                        <QrCodeSvg value={plat.url} label={plat.label} />
                      </div>
                      <div className="mt-2 flex items-center gap-1.5 font-heading-en text-[11px] font-bold uppercase tracking-[0.14em] text-[#DDBB82]">
                        <QrCode className="w-3.5 h-3.5 text-[#C59B5F]" />
                        <span>{plat.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Arabic Description */}
                  <p
                    dir="rtl"
                    className="text-sm lg:text-[14.5px] text-slate-100 font-medium leading-[1.68] text-right my-3 shrink-0"
                  >
                    {plat.description}
                  </p>

                  {/* Clickable URL + CTA Button */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3 shrink-0">
                    <a
                      href={plat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tabular text-[11.5px] text-[#DDBB82] hover:text-white underline underline-offset-4 truncate"
                    >
                      {plat.url}
                    </a>
                    <a
                      href={plat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-bold text-xs hover:bg-[#DDBB82] transition-colors shrink-0 whitespace-nowrap"
                    >
                      <span>{plat.ctaLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Closing Jury Invitation Footer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.25, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/60 rounded-2xl px-6 py-3 flex items-center justify-between gap-6 shadow-xl shrink-0"
          >
            <div className="flex items-center gap-3 shrink-0">
              <BrandMark variant="compact" dark />
              <div className="text-left">
                <div className="font-heading-en text-xs font-bold uppercase tracking-[0.18em] text-[#DDBB82]">
                  Thank You · AL MEZAN Cement
                </div>
                <div className="font-heading-en text-[11px] text-slate-300">
                  Scan any QR Code or click the direct links to explore live
                </div>
              </div>
            </div>

            <p
              dir="rtl"
              className="text-xs lg:text-[13px] text-[#F8F6F1] font-medium text-right"
            >
              ندعو لجنة التحكيم لاستكشاف صفحة الهبوط والمنصة الرقمية لأسمنت الميزان وتجربة الأدوات التفاعلية مباشرة.
            </p>
          </motion.div>
        </div>
      );
    }
  }
};
