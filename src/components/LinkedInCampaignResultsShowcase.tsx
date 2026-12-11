import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  Eye,
  Maximize2,
  Megaphone,
  Network,
  TrendingUp,
  X,
} from 'lucide-react';
import { PRESENTATION_CONTENT } from '../data/presentationData';

const EASE = [0.22, 1, 0.36, 1] as const;

export const LinkedInCampaignResultsShowcase: React.FC = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const data = PRESENTATION_CONTENT.linkedinCampaignResults;
  const highlightIcons = [Megaphone, Network, Briefcase] as const;

  return (
    <div
      dir="ltr"
      className="flex-1 min-h-0 flex flex-col justify-between gap-3.5 relative"
    >
      {/* Top Metadata Strip (Matches Facebook Campaign Results Template) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="bg-[#0B2241]/88 border border-[#C59B5F]/35 rounded-xl px-5 py-2.5 flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0A66C2] text-white shadow-[0_6px_18px_rgba(10,102,194,0.35)] shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              LinkedIn Page Analytics · Organic Performance
            </div>
            <div className="font-heading-en text-sm font-bold text-[#F8F6F1] truncate">
              {data.pageName}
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
              <span>{data.reportingPeriod}</span>
            </div>
          </div>
          <div className="h-7 w-px bg-white/10" />
          <div className="text-right">
            <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Scope
            </div>
            <div className="font-heading-en text-xs font-semibold text-slate-200">
              Organic LinkedIn Only
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Analytics Dashboard + Evidence Split */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-5">
        {/* Left Column (6 cols): Verified Organic Metrics + 3 Strategic Highlights */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          {/* Verified Organic Metrics Pair */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {/* Metric 1: Organic Impressions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2C54] via-[#0B2241] to-[#07162B] border-2 border-[#C59B5F]/75 p-4 shadow-[0_16px_38px_rgba(0,0,0,0.4)] flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#C59B5F]/10 blur-xl"
              />
              <div className="relative flex items-center justify-between gap-2">
                <span className="font-heading-en text-[11px] uppercase tracking-[0.16em] text-[#C59B5F] font-semibold">
                  {data.verifiedMetrics.impressions.label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#07162B] border border-[#C59B5F]/40 flex items-center justify-center shrink-0">
                  <Eye className="w-4 h-4 text-[#DDBB82]" />
                </div>
              </div>

              <div className="relative my-2.5 flex items-baseline justify-between gap-2">
                <span className="font-heading-en tabular-nums text-[44px] leading-none font-bold text-[#F8F6F1] tracking-tight">
                  {data.verifiedMetrics.impressions.value}
                </span>
                <span className="font-mono-tabular text-[10.5px] font-semibold text-[#07162B] bg-[#DDBB82] px-2 py-0.5 rounded-md shrink-0">
                  ORGANIC
                </span>
              </div>

              <div className="relative border-t border-white/10 pt-2 flex items-center justify-between gap-2">
                <span className="font-heading-en text-[10.5px] text-slate-300">
                  {data.verifiedMetrics.impressions.sublabel}
                </span>
                <span
                  dir="rtl"
                  className="text-[11px] text-[#DDBB82] font-medium shrink-0"
                >
                  {data.verifiedMetrics.impressions.labelAr}
                </span>
              </div>
            </motion.div>

            {/* Metric 2: Impressions Growth */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2C54] via-[#0B2241] to-[#07162B] border-2 border-[#C59B5F]/75 p-4 shadow-[0_16px_38px_rgba(0,0,0,0.4)] flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#C59B5F]/10 blur-xl"
              />
              <div className="relative flex items-center justify-between gap-2">
                <span className="font-heading-en text-[11px] uppercase tracking-[0.16em] text-[#C59B5F] font-semibold">
                  {data.verifiedMetrics.growth.label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#07162B] border border-[#C59B5F]/40 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4 text-[#DDBB82]" />
                </div>
              </div>

              <div className="relative my-2.5 flex items-baseline justify-between gap-2">
                <span className="font-heading-en tabular-nums text-[34px] leading-none font-bold text-[#DDBB82] tracking-tight">
                  {data.verifiedMetrics.growth.value}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/35 font-mono-tabular text-[11px] font-bold text-emerald-300 shrink-0">
                  <TrendingUp className="w-3 h-3" />
                  <span>Verified</span>
                </span>
              </div>

              <div className="relative border-t border-white/10 pt-2 flex items-center justify-between gap-2">
                <span className="font-heading-en text-[10.5px] text-slate-300">
                  {data.verifiedMetrics.growth.sublabel}
                </span>
                <span
                  dir="rtl"
                  className="text-[11px] text-[#DDBB82] font-medium shrink-0"
                >
                  {data.verifiedMetrics.growth.labelAr}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Non-Numerical Strategic Highlights Section */}
          <div className="flex-1 min-h-0 flex flex-col gap-2">
            <div className="flex items-center justify-between px-1 shrink-0">
              <span className="font-heading-en text-[10.5px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
                Strategic Highlights
              </span>
              <span className="font-heading-en text-[10px] text-slate-400">
                Qualitative positioning · Not measured analytics metrics
              </span>
            </div>

            <div className="flex-1 min-h-0 grid grid-rows-3 gap-2.5">
              {data.strategicHighlights.map((item, idx) => {
                const Icon = highlightIcons[idx];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.2 + idx * 0.05,
                      ease: EASE,
                    }}
                    className="rounded-2xl bg-[#0B2241]/88 border border-white/14 hover:border-[#C59B5F]/50 px-4 py-3 flex items-center justify-between gap-3.5 transition-colors shadow-[0_10px_28px_rgba(0,0,0,0.28)] min-h-0"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#07162B] border border-[#C59B5F]/35 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#DDBB82]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading-en text-xs font-bold text-[#F8F6F1]">
                            {item.title}
                          </h3>
                          <span className="font-heading-en text-[9.5px] uppercase tracking-[0.12em] text-[#C59B5F] border border-[#C59B5F]/35 bg-[#07162B]/80 px-1.5 py-0.5 rounded">
                            Strategic Focus
                          </span>
                        </div>
                        <p className="font-heading-en text-[11.5px] text-slate-300 leading-snug mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (6 cols): LinkedIn Analytics Screenshot Evidence (Framed on Metrics Chart) */}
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
                LinkedIn Page Analytics — Organic Impressions (1,139)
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
            aria-label="Enlarge LinkedIn Analytics screenshot"
            className="group relative flex-1 min-h-0 w-full rounded-xl bg-[#061326] border border-white/12 hover:border-[#C59B5F] p-2.5 flex items-center justify-center overflow-hidden transition-colors cursor-pointer"
          >
            {!imageFailed ? (
              /* Precision CSS viewport crop framing ONLY the Metrics / Impressions chart & Organic 1,139 row */
              <div
                style={{ aspectRatio: '613 / 340' }}
                className="relative w-full max-h-full overflow-hidden rounded-lg bg-white shadow-inner"
              >
                <img
                  src={data.screenshot}
                  alt="LinkedIn Page Analytics screenshot showing Organic Impressions 1,139 from Oct 27 to Nov 25, 2026"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  style={{
                    position: 'absolute',
                    width: '181.89%',
                    height: 'auto',
                    maxWidth: 'none',
                    left: '-52.69%',
                    top: '0%',
                  }}
                  className="transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </div>
            ) : (
              <div className="text-xs text-slate-300 p-4 text-center">
                LinkedIn Analytics Screenshot Unavailable
              </div>
            )}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#07162B]/90 border border-white/15 text-[10.5px] font-heading-en text-[#DDBB82] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5">
              <Maximize2 className="w-3 h-3" />
              <span>Click to zoom</span>
            </div>
          </button>

          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0 gap-4">
            <span dir="rtl" className="text-right">
              لقطة شاشة موثقة من تحليلات صفحة لينكدإن تُبرز مرات الظهور العضوي (1,139) دون الإعلانات الممولة.
            </span>
            <span className="font-mono-tabular text-slate-400 shrink-0">
              {data.reportingPeriod}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Full-Stage Lightbox for Full Authentic Screenshot Inspection */}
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
                  LinkedIn Page Analytics — {data.pageName}
                </div>
                <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
                  {data.reportingPeriod} · Verified Organic Impressions Evidence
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
                  src={data.screenshot}
                  alt="Full LinkedIn Page Analytics screenshot"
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
