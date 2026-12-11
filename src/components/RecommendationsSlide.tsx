import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calculator,
  Compass,
  FlaskConical,
  Globe,
  Handshake,
  History,
  MessageSquare,
  PieChart,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Video,
} from 'lucide-react';
import {
  PRESENTATION_CONTENT,
  RecommendationSlideContent,
  RecommendationSlideKey,
  SLIDES,
  SlideDefinition,
} from '../data/presentationData';
import { BrandMark } from './BrandMark';

const EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_SLIDES = String(SLIDES.length).padStart(2, '0');

const ENGLISH_TERMS_REGEX =
  /(AL MEZAN|Smart Selector|Build Calculator|Technical Hub|Digital Product Passport|Facebook|LinkedIn|YouTube|TikTok)/g;

/**
 * Renders RTL Arabic prose while cleanly isolating embedded English technical terms
 * in LTR spans and accenting key Arabic phrases with AL MEZAN's signature gold.
 */
const HighlightedArabicText: React.FC<{
  text: string;
  highlightPhrase?: string;
  className?: string;
}> = ({ text, highlightPhrase, className = '' }) => {
  const renderWithBidi = (segment: string, keyPrefix: string) => {
    const parts = segment.split(ENGLISH_TERMS_REGEX);
    return parts.map((part, idx) => {
      const isEnglish =
        /^[A-Za-z0-9&\-\s]+$/.test(part) && /[A-Za-z]/.test(part);
      return isEnglish ? (
        <span
          key={`${keyPrefix}-${idx}`}
          className="ltr-inline font-semibold text-[#F8F6F1]"
        >
          {part}
        </span>
      ) : (
        <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>
      );
    });
  };

  if (!highlightPhrase || !text.includes(highlightPhrase)) {
    return (
      <span dir="rtl" className={className}>
        {renderWithBidi(text, 'full')}
      </span>
    );
  }

  const startIdx = text.indexOf(highlightPhrase);
  const before = text.slice(0, startIdx);
  const match = text.slice(startIdx, startIdx + highlightPhrase.length);
  const after = text.slice(startIdx + highlightPhrase.length);

  return (
    <span dir="rtl" className={className}>
      {before && renderWithBidi(before, 'pre')}
      <span className="text-[#DDBB82] font-semibold">
        {renderWithBidi(match, 'hl')}
      </span>
      {after && renderWithBidi(after, 'post')}
    </span>
  );
};

const ICON_MAP = {
  'book-open': BookOpen,
  'message-square': MessageSquare,
  video: Video,
  compass: Compass,
  calculator: Calculator,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  'flask-conical': FlaskConical,
  target: Target,
  globe: Globe,
  handshake: Handshake,
  'bar-chart-3': BarChart3,
  'pie-chart': PieChart,
  'arrow-up-right': ArrowUpRight,
} as const;

interface RecommendationsSlideProps {
  slide: SlideDefinition;
  sectionKey: RecommendationSlideKey;
}

export const RecommendationsSlide: React.FC<RecommendationsSlideProps> = ({
  slide,
  sectionKey,
}) => {
  const data: RecommendationSlideContent =
    PRESENTATION_CONTENT.recommendations.slides[sectionKey];
  const hasBenchmark = Boolean(data.benchmark);

  return (
    <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
      {/* Header matching AL MEZAN editorial layout with Gold-Highlighted English Subtitle */}
      <div className="flex items-start justify-between gap-6 shrink-0">
        <div className="max-w-4xl text-left" dir="ltr">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="font-heading-en text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F] mb-1"
          >
            {slide.kicker}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04, ease: EASE }}
            className="font-display-en text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.06] text-[#F8F6F1] text-balance"
          >
            {data.title}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.09, ease: EASE }}
            className="flex items-center gap-3 mt-1.5"
          >
            <span className="w-8 h-[2px] bg-[#C59B5F] shrink-0" />
            <p className="font-heading-en text-sm lg:text-[15px] font-semibold text-[#DDBB82] tracking-wide">
              {data.subtitle}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82]">
            {slide.number} / {TOTAL_SLIDES}
          </span>
          <BrandMark variant="compact" dark />
        </motion.div>
      </div>

      {/* Main 3-Card Recommendation Grid */}
      <div
        dir="ltr"
        className={`grid grid-cols-3 gap-5 flex-1 min-h-0 ${
          hasBenchmark ? 'my-3.5' : 'my-5'
        }`}
      >
        {data.items.map((item, idx) => {
          const Icon = ICON_MAP[item.icon] || Sparkles;
          return (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08 + idx * 0.07, ease: EASE }}
              className={`bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/65 rounded-2xl flex flex-col justify-between transition-colors shadow-xl relative overflow-hidden ${
                hasBenchmark ? 'p-5' : 'p-6'
              }`}
            >
              {/* Subtle top architectural gold hairline */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C59B5F]/80 via-[#DDBB82]/40 to-transparent" />

              <div>
                {/* Icon + Step Number */}
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#07162B] border border-[#C59B5F]/45 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C59B5F]" />
                  </div>
                  <span className="font-mono-tabular text-sm font-bold text-[#DDBB82]">
                    {item.index}
                  </span>
                </div>

                {/* English Subheading */}
                <h3
                  className={`font-heading-en font-bold text-[#F8F6F1] leading-snug text-left border-b border-white/10 ${
                    hasBenchmark
                      ? 'text-[16px] lg:text-[17px] mt-3.5 pb-2.5'
                      : 'text-lg lg:text-[19px] mt-4 pb-3'
                  }`}
                >
                  {item.heading}
                </h3>

                {/* Arabic Recommendation Explanation */}
                <p
                  dir="rtl"
                  className={`text-slate-200 text-right ${
                    hasBenchmark
                      ? 'text-[13.5px] lg:text-[14px] leading-[1.74] mt-3'
                      : 'text-[14.5px] lg:text-[15.5px] leading-[1.82] mt-4'
                  }`}
                >
                  <HighlightedArabicText
                    text={item.description}
                    highlightPhrase={item.highlightPhrase}
                  />
                </p>
              </div>

              {/* Clean Footer Anchor */}
              <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10.5px] font-heading-en text-slate-400">
                <span className="uppercase tracking-[0.16em] text-[#C59B5F]/90 font-semibold">
                  Recommendation {item.index}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C59B5F]/75" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Optional Historical Benchmark Strip (Slide 37 — Marketing Budget only) */}
      {data.benchmark && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
          dir="ltr"
          className="mb-3.5 bg-[#061326]/95 border border-[#C59B5F]/40 rounded-xl px-5 py-3 flex items-center justify-between gap-6 shrink-0 shadow-lg"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#0B2241] border border-[#C59B5F]/45 flex items-center justify-center shrink-0">
              <History className="w-4 h-4 text-[#C59B5F]" />
            </div>
            <div className="text-left">
              <div className="font-heading-en text-xs font-bold uppercase tracking-[0.16em] text-[#DDBB82]">
                {data.benchmark.title}
              </div>
              <div
                dir="rtl"
                className="text-[11px] text-slate-300 text-right mt-0.5"
              >
                <HighlightedArabicText text={data.benchmark.disclaimerAr} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {data.benchmark.metrics.map((metric) => (
              <div
                key={metric.value}
                className="bg-[#0B2241]/95 border border-white/12 rounded-lg px-4 py-2 flex items-center gap-3"
              >
                <span className="font-mono-tabular text-lg font-bold text-[#DDBB82] leading-none">
                  {metric.value}
                </span>
                <span
                  dir="rtl"
                  className="text-xs text-slate-200 font-medium text-right leading-snug"
                >
                  <HighlightedArabicText text={metric.labelAr} />
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Visually Distinct Expected Impact Band at Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
        dir="ltr"
        className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/60 rounded-2xl px-6 py-4 flex items-center justify-between gap-6 shadow-xl shrink-0"
      >
        <div className="flex items-center gap-3 shrink-0 pr-5 border-r border-[#C59B5F]/30">
          <div className="w-9 h-9 rounded-xl bg-[#C59B5F]/15 border border-[#C59B5F]/60 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#DDBB82]" />
          </div>
          <div className="text-left">
            <div className="font-heading-en text-xs font-bold uppercase tracking-[0.2em] text-[#DDBB82]">
              Expected Impact
            </div>
            <div className="font-mono-tabular text-[10px] text-slate-300 mt-0.5">
              Future Improvement Outcome
            </div>
          </div>
        </div>

        <p
          dir="rtl"
          className="flex-1 text-sm lg:text-[15px] font-medium text-[#F8F6F1] leading-[1.7] text-right"
        >
          <HighlightedArabicText
            text={data.expectedImpact}
            highlightPhrase={data.expectedImpactHighlight}
          />
        </p>
      </motion.div>
    </div>
  );
};
