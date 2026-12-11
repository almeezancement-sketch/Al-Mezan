import React from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Crosshair,
  Eye,
  FlaskConical,
  GitCompare,
  Layers,
  MapPin,
  MessageSquare,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  CampaignPlanningLayoutType,
  PRESENTATION_CONTENT,
  SLIDES,
  SlideDefinition,
} from '../data/presentationData';
import { BrandMark } from './BrandMark';

const EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_SLIDES = String(SLIDES.length).padStart(2, '0');

const ENGLISH_TERMS_REGEX =
  /(AL MEZAN|Engagement|Views|EGP 3,000|EGP 1,800|EGP 1,200|EGP 700|EGP 100|60%|40%)/g;

const BidiText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = text.split(ENGLISH_TERMS_REGEX);
  return (
    <span dir="rtl" className={className}>
      {parts.map((part, idx) => {
        const isLtr =
          /^[A-Za-z0-9%,.\s]+$/.test(part) && /[A-Za-z0-9]/.test(part);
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

interface CampaignHeaderProps {
  slide: SlideDefinition;
  subtitle: string;
  badge?: {
    label: string;
    variant: 'actual' | 'proposed';
  };
}

const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  slide,
  subtitle,
  badge,
}) => (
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
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-heading-en text-[10px] font-bold uppercase tracking-[0.14em] ${
              badge.variant === 'actual'
                ? 'bg-emerald-500/15 border border-emerald-400/50 text-emerald-200'
                : 'bg-[#C59B5F]/18 border border-dashed border-[#DDBB82]/80 text-[#DDBB82]'
            }`}
          >
            {badge.variant === 'actual' ? (
              <CheckCircle2 className="w-3 h-3 text-emerald-300" />
            ) : (
              <Sparkles className="w-3 h-3 text-[#DDBB82]" />
            )}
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
      <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82]">
        {slide.number} / {TOTAL_SLIDES}
      </span>
      <BrandMark variant="compact" dark />
    </motion.div>
  </div>
);

interface CampaignPlanningSlideProps {
  slide: SlideDefinition;
  layoutType: CampaignPlanningLayoutType;
}

export const CampaignPlanningSlide: React.FC<CampaignPlanningSlideProps> = ({
  slide,
  layoutType,
}) => {
  const cp = PRESENTATION_CONTENT.campaignPlanning;

  switch (layoutType) {
    /* -------------------------------------------------------------------- */
    /* SLIDE 40 — CAMPAIGN OBJECTIVES                                       */
    /* -------------------------------------------------------------------- */
    case 'campaign-objectives': {
      const obj = cp.objectives;
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <CampaignHeader slide={slide} subtitle={obj.subtitle} />

          {/* Two Core Objective Cards */}
          <div dir="ltr" className="grid grid-cols-2 gap-6 flex-1 min-h-0 my-4">
            {/* Engagement Campaign */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
              className="bg-[#0B2241]/92 border border-[#C59B5F]/45 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#C59B5F] via-[#DDBB82] to-transparent" />
              <div>
                <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#07162B] border border-[#C59B5F]/50 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-[#C59B5F]" />
                    </div>
                    <div>
                      <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
                        Objective 01 · Interaction &amp; Inquiries
                      </div>
                      <h3 className="font-heading-en text-xl font-bold text-[#F8F6F1] leading-snug">
                        {obj.engagement.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-bold text-[#DDBB82]">
                    01
                  </span>
                </div>

                <ul dir="rtl" className="space-y-3.5 text-right">
                  {obj.engagement.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[14px] lg:text-[14.5px] text-slate-200 leading-[1.72]"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#C59B5F] shrink-0 mt-2.5" />
                      <span>
                        <BidiText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-heading-en text-slate-400">
                <span className="text-[#DDBB82] font-semibold">
                  Focus: Likes · Comments · Shares · Messages
                </span>
                <span className="font-mono-tabular text-[#C59B5F]">
                  Depth
                </span>
              </div>
            </motion.div>

            {/* Views Campaign */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16, ease: EASE }}
              className="bg-[#0B2241]/92 border border-white/18 hover:border-[#C59B5F]/55 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden transition-colors"
            >
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#5B8DEF] via-[#93C5FD] to-transparent" />
              <div>
                <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#07162B] border border-[#5B8DEF]/50 flex items-center justify-center shrink-0">
                      <Eye className="w-5 h-5 text-[#93C5FD]" />
                    </div>
                    <div>
                      <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#93C5FD] font-semibold">
                        Objective 02 · Reach &amp; Awareness
                      </div>
                      <h3 className="font-heading-en text-xl font-bold text-[#F8F6F1] leading-snug">
                        {obj.views.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-bold text-[#93C5FD]">
                    02
                  </span>
                </div>

                <ul dir="rtl" className="space-y-3.5 text-right">
                  {obj.views.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[14px] lg:text-[14.5px] text-slate-200 leading-[1.72]"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#93C5FD] shrink-0 mt-2.5" />
                      <span>
                        <BidiText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-heading-en text-slate-400">
                <span className="text-[#93C5FD] font-semibold">
                  Focus: Video Reach · Product Discovery · Awareness
                </span>
                <span className="font-mono-tabular text-[#93C5FD]">
                  Scale
                </span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Our Strategy Executive Banner */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/60 rounded-2xl px-6 py-4 shadow-xl shrink-0"
          >
            <div className="flex items-center justify-between gap-4 mb-2.5 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Target className="w-4 h-4 text-[#DDBB82]" />
                <span className="font-heading-en text-xs font-bold uppercase tracking-[0.2em] text-[#DDBB82]">
                  {obj.strategy.title}
                </span>
              </div>
              <span className="font-heading-en text-[10.5px] text-slate-300">
                Balanced Dual-Objective Framework
              </span>
            </div>

            <div dir="rtl" className="grid grid-cols-3 gap-4 text-right">
              {obj.strategy.points.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-[#061326]/75 border border-white/10 rounded-xl px-4 py-2.5 flex items-start gap-2.5"
                >
                  <span className="font-mono-tabular text-[11px] font-bold text-[#C59B5F] shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-xs lg:text-[13px] text-[#F8F6F1] leading-[1.6]">
                    <BidiText text={pt} />
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 41 — ACTUAL CAMPAIGN (EXECUTED EXPERIENCE)                     */
    /* -------------------------------------------------------------------- */
    case 'campaign-actual': {
      const act = cp.actualCampaign;
      const specIcons = [Target, Calendar, Wallet, TrendingUp];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <CampaignHeader
            slide={slide}
            subtitle={act.subtitle}
            badge={{
              label: 'Actual Campaign · Executed',
              variant: 'actual',
            }}
          />

          <div className="flex-1 min-h-0 flex flex-col justify-between gap-4 my-4">
            {/* 4 Confirmed Campaign Parameters */}
            <div dir="ltr" className="grid grid-cols-4 gap-4 shrink-0">
              {act.specs.map((spec, idx) => {
                const Icon = specIcons[idx] || Target;
                return (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.06 + idx * 0.06,
                      ease: EASE,
                    }}
                    className="bg-[#0B2241]/95 border border-emerald-400/30 rounded-2xl p-4 shadow-lg relative overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-400/80 to-transparent" />
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-heading-en text-[10.5px] uppercase tracking-[0.16em] text-slate-300 font-semibold">
                        {spec.label}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-[#061326] border border-emerald-400/35 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-emerald-300" />
                      </div>
                    </div>
                    <div className="font-mono-tabular text-2xl lg:text-[26px] font-bold text-[#F8F6F1] tracking-tight">
                      {spec.value}
                    </div>
                    <div
                      dir="rtl"
                      className="text-[11px] text-emerald-200/85 text-right mt-1"
                    >
                      {spec.labelAr}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* 7-Day Visual Budget Cadence Graphic (Confirmed Setup Only) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
              dir="ltr"
              className="bg-[#061326]/90 border border-white/12 rounded-xl px-5 py-3 shrink-0"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-heading-en text-[10.5px] uppercase tracking-[0.18em] text-[#DDBB82] font-semibold">
                  7-Day Controlled Test Cadence
                </span>
                <span className="font-mono-tabular text-[11px] text-emerald-300 font-semibold">
                  EGP 100 / Day × 7 Days = EGP 700 Lifetime
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <div
                    key={day}
                    className="bg-[#0B2241] border border-emerald-400/30 rounded-lg py-1.5 px-2 text-center"
                  >
                    <div className="font-mono-tabular text-[10px] text-slate-400">
                      Day 0{day}
                    </div>
                    <div className="font-mono-tabular text-[11px] font-bold text-emerald-200">
                      EGP 100
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bottom Split: Campaign Approach + What We Learned */}
            <div
              dir="ltr"
              className="grid grid-cols-12 gap-5 flex-1 min-h-0"
            >
              {/* Campaign Approach */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.26, ease: EASE }}
                className="col-span-5 bg-[#0B2241]/92 border border-[#C59B5F]/40 rounded-2xl p-5 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3.5">
                    <h3 className="font-heading-en text-base font-bold text-[#DDBB82]">
                      Campaign Approach
                    </h3>
                    <Compass className="w-4 h-4 text-[#C59B5F]" />
                  </div>
                  <p
                    dir="rtl"
                    className="text-sm lg:text-[15px] text-[#F8F6F1] leading-[1.82] text-right"
                  >
                    {act.approach}
                  </p>
                </div>

                <div className="pt-2.5 mt-3 border-t border-white/10 flex items-center justify-between text-[10.5px] font-heading-en text-slate-400">
                  <span>Phase 01 · Market Validation Test</span>
                  <span className="text-emerald-300 font-semibold">
                    Confirmed Setup
                  </span>
                </div>
              </motion.div>

              {/* What We Learned */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.32, ease: EASE }}
                className="col-span-7 bg-[#0B2241]/92 border border-white/15 rounded-2xl p-5 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3.5">
                    <h3 className="font-heading-en text-base font-bold text-[#F8F6F1]">
                      What We Learned
                    </h3>
                    <span className="font-mono-tabular text-xs text-[#C59B5F] font-semibold">
                      3 Key Takeaways
                    </span>
                  </div>
                  <div dir="rtl" className="space-y-3 text-right">
                    {act.learnings.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-[#07162B]/90 border border-white/10 rounded-xl px-4 py-3 flex items-start gap-3"
                      >
                        <span className="w-6 h-6 rounded-md bg-[#C59B5F]/15 border border-[#C59B5F]/50 font-mono-tabular text-xs font-bold text-[#DDBB82] flex items-center justify-center shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <p className="text-xs lg:text-[14px] text-slate-200 leading-[1.68]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div
            dir="rtl"
            className="text-[11px] text-slate-300 text-right border-t border-white/10 pt-2.5 flex items-center justify-between shrink-0"
          >
            <span>
              تعرض هذه الشريحة البيانات المؤكدة لإعداد التجربة الإعلانية الفعلية الأولى (الهدف والمدة والميزانية) كأساس عملي للتخطيط التالي.
            </span>
            <span className="font-heading-en text-[10.5px] text-emerald-300 font-semibold ltr-inline shrink-0 mr-4">
              Verified Actual Setup
            </span>
          </div>
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 42 — PROPOSED CAMPAIGN PLAN (FUTURE STRATEGIC PROPOSAL)        */
    /* -------------------------------------------------------------------- */
    case 'campaign-proposed': {
      const prop = cp.proposedCampaign;
      // SVG Donut math (radius = 66, circumference = 2 * PI * 66 ≈ 414.69)
      const radius = 66;
      const circumference = 2 * Math.PI * radius;
      const engagementArc = circumference * 0.6;
      const viewsArc = circumference * 0.4;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-7">
          <CampaignHeader
            slide={slide}
            subtitle={prop.subtitle}
            badge={{
              label: 'Proposed Campaign Plan · Not Yet Executed',
              variant: 'proposed',
            }}
          />

          {/* Top Proposed Campaign Details Bar */}
          <div dir="ltr" className="grid grid-cols-4 gap-3.5 mt-3 mb-3.5 shrink-0">
            {prop.details.map((d, idx) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.05 + idx * 0.05,
                  ease: EASE,
                }}
                className="bg-[#0B2241]/92 border border-dashed border-[#C59B5F]/55 rounded-xl px-4 py-2.5 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-heading-en text-[10px] uppercase tracking-[0.15em] text-[#C59B5F] font-semibold">
                    {d.label}
                  </div>
                  <div className="font-mono-tabular text-lg lg:text-xl font-bold text-[#F8F6F1] mt-0.5">
                    {d.value}
                  </div>
                </div>
                <span
                  dir="rtl"
                  className="text-[10.5px] text-slate-300 text-right max-w-[92px] leading-snug"
                >
                  {d.labelAr}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Main 12-Column Split: Visual Donut Budget Allocation Chart + Rationale & Optimization */}
          <div
            dir="ltr"
            className="grid grid-cols-12 gap-5 flex-1 min-h-0"
          >
            {/* Left: Visual Budget Allocation Chart (60% / 40%) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="col-span-5 bg-[#0B2241]/95 border border-[#C59B5F]/50 rounded-2xl p-5 flex flex-col justify-between shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h3 className="font-heading-en text-sm font-bold uppercase tracking-[0.14em] text-[#DDBB82]">
                  Budget Allocation
                </h3>
                <span className="font-mono-tabular text-[11px] text-slate-300">
                  Proposed Split · 100%
                </span>
              </div>

              {/* Animated SVG Donut Chart */}
              <div className="flex items-center justify-center my-auto py-1">
                <div className="relative w-[176px] h-[176px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 180 180"
                    className="w-full h-full -rotate-90"
                    aria-label="Proposed budget allocation chart: 60% Engagement and 40% Views"
                  >
                    {/* Base Track */}
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="20"
                    />
                    {/* 40% Views Segment (drawn from 60% offset) */}
                    <motion.circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#5B8DEF"
                      strokeWidth="20"
                      strokeDasharray={`${viewsArc} ${circumference}`}
                      strokeDashoffset={-engagementArc}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.65, delay: 0.3, ease: EASE }}
                    />
                    {/* 60% Engagement Segment (Primary Gold) */}
                    <motion.circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#C59B5F"
                      strokeWidth="20"
                      strokeDasharray={`${engagementArc} ${circumference}`}
                      initial={{ strokeDashoffset: engagementArc }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-heading-en text-[9.5px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
                      Proposed
                    </span>
                    <span className="font-mono-tabular text-lg font-bold text-[#F8F6F1] leading-tight mt-0.5">
                      EGP 3,000
                    </span>
                    <span className="font-mono-tabular text-[10px] text-slate-300">
                      30 Days
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Stacked Breakdown Bars */}
              <div className="space-y-2.5 pt-2 border-t border-white/10">
                {prop.allocation.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-sm ${
                            item.tone === 'gold'
                              ? 'bg-[#C59B5F]'
                              : 'bg-[#5B8DEF]'
                          }`}
                        />
                        <span className="font-heading-en font-bold text-[#F8F6F1]">
                          {item.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 font-mono-tabular">
                        <span className="text-slate-300 text-[11px]">
                          {item.amount}
                        </span>
                        <span
                          className={`font-bold ${
                            item.tone === 'gold'
                              ? 'text-[#DDBB82]'
                              : 'text-[#93C5FD]'
                          }`}
                        >
                          {item.percent}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-[#061326] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percent}%` }}
                        transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
                        className={`h-full rounded-full ${
                          item.tone === 'gold'
                            ? 'bg-gradient-to-r from-[#C59B5F] to-[#DDBB82]'
                            : 'bg-gradient-to-r from-[#3B82F6] to-[#93C5FD]'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Why This Allocation? + Optimization Strategy */}
            <div className="col-span-7 flex flex-col justify-between gap-3.5 min-h-0">
              {/* Why This Allocation? */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.2, ease: EASE }}
                className="bg-[#0B2241]/92 border border-white/15 rounded-2xl p-4.5 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                  <h3 className="font-heading-en text-sm font-bold uppercase tracking-[0.14em] text-[#DDBB82]">
                    Why This Allocation?
                  </h3>
                  <span className="font-mono-tabular text-[11px] text-[#C59B5F]">
                    60% / 40% Rationale
                  </span>
                </div>
                <div dir="rtl" className="space-y-2.5 text-right">
                  {prop.whyAllocation.map((reason, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl px-4 py-2.5 border flex items-start gap-3 ${
                        idx === 0
                          ? 'bg-[#07162B]/90 border-[#C59B5F]/35'
                          : 'bg-[#07162B]/90 border-[#5B8DEF]/35'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular text-xs font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 ${
                          idx === 0
                            ? 'bg-[#C59B5F]/20 text-[#DDBB82]'
                            : 'bg-[#5B8DEF]/20 text-[#93C5FD]'
                        }`}
                      >
                        {idx === 0 ? '60%' : '40%'}
                      </span>
                      <p className="text-xs lg:text-[13px] text-slate-200 leading-[1.66]">
                        <BidiText text={reason} />
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Optimization Strategy */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.28, ease: EASE }}
                className="bg-[#0B2241]/92 border border-[#C59B5F]/40 rounded-2xl p-4.5 flex-1 flex flex-col justify-between shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
                  <h3 className="font-heading-en text-sm font-bold uppercase tracking-[0.14em] text-[#F8F6F1]">
                    Optimization Strategy
                  </h3>
                  <SlidersHorizontal className="w-4 h-4 text-[#C59B5F]" />
                </div>

                <div dir="rtl" className="grid grid-cols-2 gap-2.5 text-right my-auto">
                  {prop.optimizationStrategy.map((step, idx) => (
                    <div
                      key={idx}
                      className="bg-[#061326]/90 border border-white/10 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
                    >
                      <span className="font-mono-tabular text-[11px] font-bold text-[#C59B5F] shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-xs lg:text-[12.5px] text-slate-200 leading-[1.58]">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Mandatory Proposal Clarity Footer */}
          <div
            dir="rtl"
            className="mt-3 bg-[#061326]/90 border border-dashed border-[#C59B5F]/45 rounded-xl px-4 py-2 text-[11px] text-[#DDBB82] text-right flex items-center justify-between shrink-0"
          >
            <span>{prop.proposalDisclaimerAr}</span>
            <span className="font-heading-en text-[10.5px] text-[#C59B5F] font-semibold ltr-inline shrink-0 mr-4">
              Proposed Plan · Future Scope
            </span>
          </div>
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 43 — TARGET AUDIENCE & GEOGRAPHIC TARGETING                    */
    /* -------------------------------------------------------------------- */
    case 'campaign-targeting': {
      const tgt = cp.targeting;
      const pillarIcons = [Users, Crosshair, MapPin];

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <CampaignHeader slide={slide} subtitle={tgt.subtitle} />

          <div
            dir="ltr"
            className="grid grid-cols-12 gap-6 flex-1 min-h-0 my-5 items-stretch"
          >
            {/* Left: Conceptual Concentric Targeting Diagram (No invented cities) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="col-span-5 bg-[#0B2241]/92 border border-[#C59B5F]/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-heading-en text-xs font-bold uppercase tracking-[0.16em] text-[#DDBB82]">
                  Focused Targeting Model
                </span>
                <Layers className="w-4 h-4 text-[#C59B5F]" />
              </div>

              {/* Clean Architectural Concentric Radar Graphic */}
              <div className="my-auto py-2 flex flex-col items-center justify-center">
                <svg
                  viewBox="0 0 320 270"
                  className="w-full max-w-[300px] h-auto"
                  aria-label="Concentric targeting diagram from broad audience to distribution-aligned construction audience"
                >
                  {/* Outer Ring: Unfocused Broad Reach */}
                  <circle
                    cx="160"
                    cy="135"
                    r="118"
                    fill="rgba(6, 19, 38, 0.55)"
                    stroke="rgba(148, 163, 184, 0.28)"
                    strokeWidth="1.25"
                    strokeDasharray="5 5"
                  />
                  <text
                    x="160"
                    y="34"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                    letterSpacing="1.2"
                  >
                    BROAD UNFOCUSED SPEND (AVOIDED)
                  </text>

                  {/* Middle Ring: Distribution Coverage Scope */}
                  <circle
                    cx="160"
                    cy="142"
                    r="82"
                    fill="rgba(197, 155, 95, 0.1)"
                    stroke="#C59B5F"
                    strokeWidth="1.5"
                  />
                  <text
                    x="160"
                    y="79"
                    textAnchor="middle"
                    fill="#DDBB82"
                    fontSize="9.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    DISTRIBUTION COVERAGE AREAS
                  </text>

                  {/* Inner Core: Relevant Construction Audience */}
                  <circle
                    cx="160"
                    cy="148"
                    r="48"
                    fill="#07162B"
                    stroke="#DDBB82"
                    strokeWidth="2"
                  />
                  <text
                    x="160"
                    y="142"
                    textAnchor="middle"
                    fill="#F8F6F1"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="700"
                  >
                    CONSTRUCTION
                  </text>
                  <text
                    x="160"
                    y="157"
                    textAnchor="middle"
                    fill="#DDBB82"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    &amp; CEMENT
                  </text>
                  <text
                    x="160"
                    y="171"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="8.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    TARGET AUDIENCE
                  </text>

                  {/* Precision Crosshair Accents */}
                  <line
                    x1="28"
                    y1="148"
                    x2="68"
                    y2="148"
                    stroke="rgba(197,155,95,0.45)"
                    strokeWidth="1"
                  />
                  <line
                    x1="252"
                    y1="148"
                    x2="292"
                    y2="148"
                    stroke="rgba(197,155,95,0.45)"
                    strokeWidth="1"
                  />
                  <circle cx="78" cy="148" r="3" fill="#C59B5F" />
                  <circle cx="242" cy="148" r="3" fill="#C59B5F" />
                </svg>
              </div>

              <p
                dir="rtl"
                className="text-xs text-slate-300 leading-[1.68] text-right border-t border-white/10 pt-3"
              >
                توجيه الميزانية نحو الجمهور الأكثر صلة بقطاع البناء داخل نطاق التغطية الفعلية لتعظيم كفاءة الإنفاق الإعلاني.
              </p>
            </motion.div>

            {/* Right: 3 Targeting Strategy Pillars */}
            <div className="col-span-7 flex flex-col justify-between gap-4">
              {tgt.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] || Target;
                return (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + idx * 0.08,
                      ease: EASE,
                    }}
                    className="flex-1 bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/65 rounded-2xl p-5 flex flex-col justify-between transition-colors shadow-xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C59B5F]/75 to-transparent" />
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#07162B] border border-[#C59B5F]/45 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#C59B5F]" />
                        </div>
                        <h3 className="font-heading-en text-base lg:text-[17px] font-bold text-[#F8F6F1]">
                          {pillar.heading}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#DDBB82]">
                        {pillar.index}
                      </span>
                    </div>

                    <p
                      dir="rtl"
                      className="text-sm lg:text-[15.5px] text-slate-200 leading-[1.78] text-right my-auto"
                    >
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div
            dir="rtl"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/45 rounded-xl px-5 py-3 text-xs lg:text-[13px] text-[#F8F6F1] text-right flex items-center justify-between gap-4 shrink-0"
          >
            <span>
              يُحدد النطاق الجغرافي للحملة حصريًا وفق مناطق التوزيع والتغطية المعتمدة لأسمنت الميزان لضمان توافق الإعلان مع القدرة الفعلية على التوريد.
            </span>
            <span className="font-heading-en text-[11px] font-semibold text-[#DDBB82] ltr-inline shrink-0">
              Precision Over Broad Reach
            </span>
          </div>
        </div>
      );
    }

    /* -------------------------------------------------------------------- */
    /* SLIDE 44 — CAMPAIGN OPTIMIZATION (MEASURE. LEARN. IMPROVE.)          */
    /* -------------------------------------------------------------------- */
    case 'campaign-optimization': {
      const opt = cp.optimization;
      const stepIcons = [
        Activity,
        FlaskConical,
        GitCompare,
        SlidersHorizontal,
        RefreshCw,
      ];

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <CampaignHeader slide={slide} subtitle={opt.subtitle} />

          {/* Continuous Optimization Loop Process Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            dir="ltr"
            className="bg-[#061326]/92 border border-[#C59B5F]/35 rounded-xl px-5 py-3 mt-4 mb-4 flex items-center justify-between gap-2 shrink-0"
          >
            {opt.steps.map((step, idx) => (
              <React.Fragment key={step.index}>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#C59B5F]/20 border border-[#C59B5F] font-mono-tabular text-[10.5px] font-bold text-[#DDBB82] flex items-center justify-center shrink-0">
                    {step.index}
                  </span>
                  <span className="font-heading-en text-[11.5px] font-semibold text-[#F8F6F1] truncate">
                    {step.heading}
                  </span>
                </div>
                {idx < opt.steps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#C59B5F]/75 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </motion.div>

          {/* 5 Optimization Pillars in Balanced 3 + 2 Grid (Matching Slide 02 Symmetry) */}
          <div dir="ltr" className="grid grid-cols-6 gap-4 flex-1 min-h-0 mb-4">
            {opt.steps.map((step, idx) => {
              const Icon = stepIcons[idx] || RefreshCw;
              return (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.06,
                    ease: EASE,
                  }}
                  className={`${
                    idx < 3 ? 'col-span-2' : 'col-span-3'
                  } bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/65 rounded-2xl p-5 flex flex-col justify-between transition-colors shadow-xl relative overflow-hidden`}
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C59B5F]/75 via-[#DDBB82]/35 to-transparent" />
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#07162B] border border-[#C59B5F]/45 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#C59B5F]" />
                        </div>
                        <h3 className="font-heading-en text-[15px] lg:text-base font-bold text-[#F8F6F1] leading-snug">
                          {step.heading}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-[#DDBB82] shrink-0">
                        {step.index}
                      </span>
                    </div>

                    <p
                      dir="rtl"
                      className="text-sm lg:text-[15px] text-slate-200 leading-[1.78] text-right"
                    >
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-2.5 mt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-heading-en text-slate-400">
                    <span className="uppercase tracking-[0.16em] text-[#C59B5F]/90 font-semibold">
                      {step.stageTag}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59B5F]/80" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Closing Optimization Footer */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.34, ease: EASE }}
            dir="ltr"
            className="bg-gradient-to-r from-[#0B2241] via-[#102B51] to-[#0B2241] border border-[#C59B5F]/55 rounded-2xl px-6 py-3.5 flex items-center justify-between gap-6 shadow-xl shrink-0"
          >
            <div className="flex items-center gap-3 shrink-0 pr-5 border-r border-[#C59B5F]/30">
              <div className="w-8 h-8 rounded-lg bg-[#C59B5F]/15 border border-[#C59B5F]/60 flex items-center justify-center">
                <RefreshCw className="w-4 h-4 text-[#DDBB82]" />
              </div>
              <div className="text-left">
                <div className="font-heading-en text-xs font-bold uppercase tracking-[0.2em] text-[#DDBB82]">
                  Continuous Cycle
                </div>
                <div className="font-mono-tabular text-[10px] text-slate-300">
                  Measure · Learn · Improve
                </div>
              </div>
            </div>

            <p
              dir="rtl"
              className="flex-1 text-xs lg:text-sm font-medium text-[#F8F6F1] leading-[1.68] text-right"
            >
              تعتمد خطة التحسين المستمر على القياس الفعلي والمقارنة المنظمة بين المحتوى والجمهور والمناطق لضمان توجيه الميزانية نحو الأعلى كفاءة في كل حملة قادمة.
            </p>
          </motion.div>
        </div>
      );
    }
  }
};
