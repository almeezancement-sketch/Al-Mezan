import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  Calendar,
  Compass,
  Eye,
  HeartHandshake,
  Maximize2,
  MessageSquare,
  MousePointerClick,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { PRESENTATION_CONTENT } from '../data/presentationData';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FacebookCampaignResultsShowcaseProps {
  variant: 'paid-campaign' | 'page-performance';
}

export const FacebookCampaignResultsShowcase: React.FC<
  FacebookCampaignResultsShowcaseProps
> = ({ variant }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const { paidCampaign, pagePerformance } =
    PRESENTATION_CONTENT.facebookCampaignResults;

  if (variant === 'paid-campaign') {
    const kpiIcons = [Users, BarChart3, Wallet, TrendingUp] as const;

    return (
      <div
        dir="ltr"
        className="flex-1 min-h-0 flex flex-col justify-between gap-3.5 relative"
      >
        {/* Top Metadata Banner */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="bg-[#0B2241]/88 border border-[#C59B5F]/35 rounded-xl px-5 py-2.5 flex items-center justify-between gap-4 shrink-0"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1877F2] text-white shadow-[0_6px_18px_rgba(24,119,242,0.35)] shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M13.5 21v-7.5h2.55l.38-2.95H13.5V8.66c0-.85.24-1.43 1.46-1.43h1.56V4.59c-.27-.04-1.2-.12-2.28-.12-2.25 0-3.79 1.38-3.79 3.9v2.18H7.9v2.95h2.55V21h3.05z" />
              </svg>
            </span>
            <div className="min-w-0">
              <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                Meta Ads Manager · Campaign
              </div>
              <div className="font-heading-en text-sm font-bold text-[#F8F6F1] truncate">
                {paidCampaign.campaignName}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="text-right">
              <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Reporting Period
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#DDBB82]">
                <Calendar className="w-3.5 h-3.5 text-[#C59B5F]" />
                <span>{paidCampaign.reportingPeriod}</span>
              </div>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div className="text-right">
              <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Scope
              </div>
              <div className="font-heading-en text-xs font-semibold text-slate-200">
                Paid Ad Campaign Only
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Split Layout: Metrics Left (5 cols) + Ads Manager Evidence Right (7 cols) */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-5">
          {/* Left Column: Focal Result + 2x2 Supporting KPIs */}
          <div className="col-span-5 flex flex-col gap-3.5 min-h-0">
            {/* Hero Focal Metric: 31 Messaging Conversations */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2C54] via-[#0B2241] to-[#07162B] border-2 border-[#C59B5F]/75 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] shrink-0"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#C59B5F]/12 blur-2xl"
              />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-heading-en text-[10.5px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Primary Campaign Result</span>
                  </div>
                  <h3 className="font-heading-en text-lg font-bold text-[#F8F6F1] mt-1">
                    {paidCampaign.primaryResult.label}
                  </h3>
                  <p
                    dir="rtl"
                    className="text-xs text-slate-300 text-right mt-0.5"
                  >
                    {paidCampaign.primaryResult.labelAr}
                  </p>
                </div>
                <span className="font-mono-tabular text-[11px] font-semibold text-[#07162B] bg-[#DDBB82] px-2.5 py-1 rounded-md shrink-0">
                  GOAL RESULT
                </span>
              </div>

              <div className="relative mt-3 pt-3 border-t border-white/10 flex items-baseline justify-between gap-4">
                <span className="font-heading-en tabular-nums text-[62px] leading-none font-bold text-[#DDBB82] tracking-tight">
                  {paidCampaign.primaryResult.value}
                </span>
                <div className="text-right">
                  <div className="font-heading-en text-xs font-semibold text-[#F8F6F1]">
                    Direct Leads Initiated
                  </div>
                  <div className="font-mono-tabular text-[11px] text-[#C59B5F] mt-0.5">
                    7-day click attribution
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2x2 Balanced Supporting KPI Cards */}
            <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
              {paidCampaign.kpis.map((kpi, idx) => {
                const Icon = kpiIcons[idx];
                const isGoldHighlight = kpi.accent === 'gold';
                return (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.14 + idx * 0.05,
                      ease: EASE,
                    }}
                    className={`rounded-2xl p-4 flex flex-col justify-between transition-colors ${
                      isGoldHighlight
                        ? 'bg-[#0B2241]/95 border border-[#C59B5F]/55 shadow-[0_12px_30px_rgba(0,0,0,0.3)]'
                        : 'bg-[#0B2241]/85 border border-white/14 shadow-[0_10px_26px_rgba(0,0,0,0.25)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading-en text-[11px] uppercase tracking-[0.14em] text-[#C59B5F] font-semibold">
                        {kpi.label}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-[#07162B] border border-white/10 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-[#DDBB82]" />
                      </div>
                    </div>

                    <div className="my-1.5">
                      <div
                        className={`font-mono-tabular text-2xl lg:text-[26px] font-bold tracking-tight leading-none ${
                          isGoldHighlight ? 'text-[#DDBB82]' : 'text-[#F8F6F1]'
                        }`}
                      >
                        {kpi.value}
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-2 flex items-center justify-between gap-2">
                      <span className="font-heading-en text-[10.5px] text-slate-300">
                        {kpi.sublabel}
                      </span>
                      <span
                        dir="rtl"
                        className="text-[10.5px] text-slate-400 shrink-0"
                      >
                        {kpi.labelAr}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Supporting Ads Manager Screenshot Evidence */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.52, delay: 0.16, ease: EASE }}
            className="col-span-7 bg-[#0B2241]/82 border border-white/15 rounded-2xl p-4 flex flex-col justify-between min-h-0 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 shrink-0">
              <div>
                <div className="font-heading-en text-[10.5px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                  Verified Source Evidence
                </div>
                <div className="font-heading-en text-xs font-semibold text-[#F8F6F1] mt-0.5">
                  Meta Ads Manager — {paidCampaign.campaignName}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#07162B] border border-[#C59B5F]/50 text-[#DDBB82] hover:border-[#DDBB82] hover:text-white font-heading-en font-semibold text-[11px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Full Screenshot</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Enlarge Meta Ads Manager screenshot"
              className="group relative flex-1 min-h-0 w-full rounded-xl bg-[#061326] border border-white/12 hover:border-[#C59B5F] p-1.5 flex items-center justify-center overflow-hidden transition-colors cursor-pointer"
            >
              {!imageFailed ? (
                <img
                  src={paidCampaign.screenshot}
                  alt="Meta Ads Manager screenshot for First campaign AI Meezan showing 31 messaging conversations, 2,442 reach, 3,485 impressions, EGP 392.65 spent, and EGP 12.67 cost per result"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.015]"
                />
              ) : (
                <div className="text-xs text-slate-300 p-4 text-center">
                  Meta Ads Manager Screenshot Unavailable
                </div>
              )}
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#07162B]/90 border border-white/15 text-[10.5px] font-heading-en text-[#DDBB82] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5">
                <Maximize2 className="w-3 h-3" />
                <span>Click to zoom</span>
              </div>
            </button>

            <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0 gap-4">
              <span dir="rtl" className="text-right">
                لقطة شاشة موثقة من مدير إعلانات ميتا توضح أداء الحملة الإعلانية الممولة بشكل مستقل.
              </span>
              <span className="font-mono-tabular text-slate-400 shrink-0">
                {paidCampaign.reportingPeriod}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Stage Lightbox for Uncropped Screenshot Inspection */}
        <AnimatePresence>
          {isLightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 z-40 bg-[#040B16]/94 backdrop-blur-sm rounded-xl flex flex-col justify-between p-5"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="font-heading-en text-sm font-bold text-[#F8F6F1]">
                    Meta Ads Manager — {paidCampaign.campaignName}
                  </div>
                  <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
                    {paidCampaign.reportingPeriod} · Verified Campaign Evidence
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-white/20 text-xs font-heading-en text-white hover:border-[#C59B5F] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center py-3">
                <div className="w-full h-full flex items-center justify-center bg-[#061326] border border-white/15 rounded-xl p-3 overflow-hidden">
                  <img
                    src={paidCampaign.screenshot}
                    alt="Full Meta Ads Manager campaign results screenshot"
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  /* -------------------------------------------------------------------- */
  /* SLIDE TWO — FACEBOOK PAGE PERFORMANCE (META BUSINESS SUITE INSIGHTS) */
  /* -------------------------------------------------------------------- */
  const heroIcons = [Eye, MousePointerClick] as const;
  const secondaryIcons = [
    Users,
    Compass,
    HeartHandshake,
    UserPlus,
  ] as const;

  return (
    <div
      dir="ltr"
      className="flex-1 min-h-0 flex flex-col justify-between gap-3.5 relative"
    >
      {/* Top Metadata Strip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="bg-[#0B2241]/88 border border-[#C59B5F]/35 rounded-xl px-5 py-2.5 flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1877F2] text-white shadow-[0_6px_18px_rgba(24,119,242,0.35)] shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M13.5 21v-7.5h2.55l.38-2.95H13.5V8.66c0-.85.24-1.43 1.46-1.43h1.56V4.59c-.27-.04-1.2-.12-2.28-.12-2.25 0-3.79 1.38-3.79 3.9v2.18H7.9v2.95h2.55V21h3.05z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Meta Business Suite · Page Insights
            </div>
            <div className="font-heading-en text-sm font-bold text-[#F8F6F1] truncate">
              {pagePerformance.pageName}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <div className="text-right">
            <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Reporting Period
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#DDBB82]">
              <Calendar className="w-3.5 h-3.5 text-[#C59B5F]" />
              <span>{pagePerformance.reportingPeriod}</span>
            </div>
          </div>
          <div className="h-7 w-px bg-white/10" />
          <div className="text-right">
            <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Scope
            </div>
            <div className="font-heading-en text-xs font-semibold text-slate-200">
              Page Insights Only
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Analytics Dashboard + Evidence Split */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-5">
        {/* Left Column (6 cols): 2 Hero Metrics (Views & Link Clicks) + 4 Supporting KPIs */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          {/* Prominent KPI Pair: Views & Link Clicks */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {pagePerformance.heroMetrics.map((metric, idx) => {
              const Icon = heroIcons[idx];
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.08 + idx * 0.06,
                    ease: EASE,
                  }}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2C54] via-[#0B2241] to-[#07162B] border-2 border-[#C59B5F]/75 p-4 shadow-[0_16px_38px_rgba(0,0,0,0.4)] flex flex-col justify-between"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#C59B5F]/10 blur-xl"
                  />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="font-heading-en text-[11px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
                      {metric.label}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#07162B] border border-[#C59B5F]/40 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#DDBB82]" />
                    </div>
                  </div>

                  <div className="relative my-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-heading-en tabular-nums text-[46px] leading-none font-bold text-[#F8F6F1] tracking-tight">
                      {metric.value}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/35 font-mono-tabular text-xs font-bold text-emerald-300">
                      <TrendingUp className="w-3 h-3" />
                      <span>{metric.growth}</span>
                    </span>
                  </div>

                  <div className="relative border-t border-white/10 pt-2 flex items-center justify-between gap-2">
                    <span className="font-heading-en text-[10.5px] text-slate-300">
                      {metric.sublabel}
                    </span>
                    <span
                      dir="rtl"
                      className="text-[11px] text-[#DDBB82] font-medium"
                    >
                      {metric.labelAr}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Supporting 2x2 KPI Cards: Viewers, Visits, Content Interactions, Follows */}
          <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
            {pagePerformance.secondaryMetrics.map((metric, idx) => {
              const Icon = secondaryIcons[idx];
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.18 + idx * 0.05,
                    ease: EASE,
                  }}
                  className="rounded-2xl bg-[#0B2241]/88 border border-white/14 hover:border-[#C59B5F]/50 p-4 flex flex-col justify-between transition-colors shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading-en text-[11px] uppercase tracking-[0.14em] text-[#C59B5F] font-semibold">
                      {metric.label}
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-[#07162B] border border-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-[#DDBB82]" />
                    </div>
                  </div>

                  <div className="my-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-[30px] leading-none font-bold text-[#DDBB82] tracking-tight">
                      {metric.value}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-400/30 font-mono-tabular text-[11px] font-semibold text-emerald-300">
                      <span>{metric.growth}</span>
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-2 flex items-center justify-between gap-2">
                    <span className="font-heading-en text-[10.5px] text-slate-300 truncate">
                      {metric.sublabel}
                    </span>
                    <span
                      dir="rtl"
                      className="text-[10.5px] text-slate-400 shrink-0"
                    >
                      {metric.labelAr}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column (6 cols): Meta Business Suite Insights Supporting Evidence */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.52, delay: 0.16, ease: EASE }}
          className="col-span-6 bg-[#0B2241]/82 border border-white/15 rounded-2xl p-4 flex flex-col justify-between min-h-0 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 shrink-0">
            <div>
              <div className="font-heading-en text-[10.5px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                Verified Source Evidence
              </div>
              <div className="font-heading-en text-xs font-semibold text-[#F8F6F1] mt-0.5">
                Meta Business Suite — Page Insights
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#07162B] border border-[#C59B5F]/50 text-[#DDBB82] hover:border-[#DDBB82] hover:text-white font-heading-en font-semibold text-[11px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect Full Screenshot</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Enlarge Meta Business Suite Insights screenshot"
            className="group relative flex-1 min-h-0 w-full rounded-xl bg-[#061326] border border-white/12 hover:border-[#C59B5F] p-1.5 flex items-center justify-center overflow-hidden transition-colors cursor-pointer"
          >
            {!imageFailed ? (
              <img
                src={pagePerformance.screenshot}
                alt="Meta Business Suite Insights screenshot for 23 Nov 2026 - 27 Nov 2026 showing Page performance metrics"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="text-xs text-slate-300 p-4 text-center">
                Meta Business Suite Screenshot Unavailable
              </div>
            )}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#07162B]/90 border border-white/15 text-[10.5px] font-heading-en text-[#DDBB82] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5">
              <Maximize2 className="w-3 h-3" />
              <span>Click to zoom</span>
            </div>
          </button>

          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0 gap-4">
            <span dir="rtl" className="text-right">
              بيانات Meta Business Suite الموثقة للصفحة دون دمجها مع نتائج الإعلانات الممولة.
            </span>
            <span className="font-mono-tabular text-slate-400 shrink-0">
              {pagePerformance.reportingPeriod}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Full-Stage Lightbox for Uncropped Screenshot Inspection */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-40 bg-[#040B16]/94 backdrop-blur-sm rounded-xl flex flex-col justify-between p-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="font-heading-en text-sm font-bold text-[#F8F6F1]">
                  Meta Business Suite Insights — {pagePerformance.pageName}
                </div>
                <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
                  {pagePerformance.reportingPeriod} · Primary Insights Screenshot
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-white/20 text-xs font-heading-en text-white hover:border-[#C59B5F] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center py-3">
              <div className="w-full h-full flex items-center justify-center bg-[#061326] border border-white/15 rounded-xl p-3 overflow-hidden">
                <img
                  src={pagePerformance.screenshot}
                  alt="Full Meta Business Suite Insights screenshot"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
