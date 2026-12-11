import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Building2,
  Calculator,
  Calendar,
  Compass,
  Cpu,
  Eye,
  FolderKanban,
  Globe,
  Handshake,
  Instagram,
  Layers,
  Leaf,
  Lightbulb,
  Megaphone,
  MessageSquare,
  PieChart,
  QrCode,
  Radio,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  PRESENTATION_CONTENT,
  SLIDES,
  SlideDefinition,
} from '../data/presentationData';
import { BrandMark } from './BrandMark';
import { SocialMediaShowcase } from './SocialMediaShowcase';
import { FacebookCampaignResultsShowcase } from './FacebookCampaignResultsShowcase';
import { LinkedInCampaignResultsShowcase } from './LinkedInCampaignResultsShowcase';
import { FacebookMessagesShowcase } from './FacebookMessagesShowcase';
import { RecommendationsSlide } from './RecommendationsSlide';
import { CampaignPlanningSlide } from './CampaignPlanningSlide';
import { DigitalPlatformSlide } from './DigitalPlatformSlide';
import {
  CarbonCalculatorMockup,
  MaterialTraceabilityMockup,
  PredictiveAlertsMockup,
  ProjectDigitalTwinMockup,
  TechnicalAiMockup,
} from './DigitalFeatureShowcase';

interface SlideRendererProps {
  slide: SlideDefinition;
  onNavigateSlide: (slideIndexZeroBased: number) => void;
  onOpenGoogleSlides: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const TOTAL_SLIDES = String(SLIDES.length).padStart(2, '0');

/**
 * Helper to isolate English technical terms embedded inside Arabic prose
 * so bidirectional rendering stays clean and never scrambles word order.
 */
const BidiArabicText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = text.split(
    /(AL MEZAN|Al Mezan Cement|Al Mezan Admin|Al Mezan|Digital Construction Platform|Smart Cement Selector|Cement Calculator|Cement IQ|Technical AI Assistant|Technical Hub|Project Digital Passport|Project Digital Twin|Project Risk Radar|Project Workspace|Sustainability & Carbon Calculator|Smart Material Traceability|Predictive Project Alerts|Brand Positioning & Trust|Digital Transformation|Customer Experience|Innovation & Differentiation|Sustainable Development|SCAMPER|Combination|Adaptation|Substitution|Workspace|QR Code|Likes|Comments|Shares|Facebook|Instagram|LinkedIn|YouTube|TikTok|Website|Video Content|Digital Campaigns|Video 01|Video 02|Homeowner|Contractor|Engineer|B2C|B2B)/g
  );

  return (
    <span dir="rtl" className={className}>
      {parts.map((part, idx) => {
        const isEnglishTerm = /^[A-Za-z0-9&\-\s]+$/.test(part) && /[A-Za-z]/.test(part);
        return isEnglishTerm ? (
          <span key={idx} className="ltr-inline font-medium">
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        );
      })}
    </span>
  );
};

const SlideHeader: React.FC<{
  kicker: string;
  title: string;
  subtitle?: string;
  number: string;
  dark?: boolean;
}> = ({ kicker, title, subtitle, number, dark = true }) => (
  <div className="flex items-start justify-between gap-6 mb-4 shrink-0">
    {/* Brand Mark & Slide Counter on Right (RTL start) or Left depending on flow;
        Keep English Title clearly LTR-aligned in its block for clean hierarchy */}
    <div className="max-w-4xl text-left" dir="ltr">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="font-heading-en text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F] mb-1"
      >
        {kicker}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.04, ease: EASE }}
        className={`font-display-en text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.05] text-balance ${
          dark ? 'text-[#F8F6F1]' : 'text-[#0B2241]'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          dir="rtl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.09, ease: EASE }}
          className={`text-xs lg:text-sm mt-1.5 leading-relaxed text-right ${
            dark ? 'text-slate-300' : 'text-[#4A5568]'
          }`}
        >
          <BidiArabicText text={subtitle} />
        </motion.p>
      )}
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="flex items-center gap-3 shrink-0"
    >
      <span
        className={`font-mono-tabular text-xs font-semibold ${
          dark ? 'text-[#DDBB82]' : 'text-[#9C7438]'
        }`}
      >
        {number} / {TOTAL_SLIDES}
      </span>
      <BrandMark variant="compact" dark={dark} />
    </motion.div>
  </div>
);

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  onNavigateSlide,
  onOpenGoogleSlides,
}) => {
  const [previewFeatureIdx, setPreviewFeatureIdx] = useState<number | null>(null);
  const [budgetView, setBudgetView] = useState<'allocation' | 'priorities'>('allocation');

  switch (slide.layoutType) {
    /* ------------------------------------------------------------------ */
    /* SLIDE 01 — PROJECT NAME                                            */
    /* ------------------------------------------------------------------ */
    case 'project-name':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          {/* Top Editorial Bar */}
          <div
            dir="ltr"
            className="relative z-10 flex items-center justify-between text-xs border-b border-white/10 pb-3"
          >
            <span className="font-heading-en uppercase tracking-[0.25em] text-[#C59B5F] font-semibold">
              Al Mezan Cement · Corporate &amp; Digital Strategy
            </span>
            <span className="font-mono-tabular text-[#DDBB82]">
              {slide.number} / {TOTAL_SLIDES}
            </span>
          </div>

          {/* Minimal Centered Monumental Identity */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: EASE }}
            >
              <BrandMark variant="medallion" dark className="w-56 h-56" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
              className="mt-2 flex flex-col items-center"
            >
              <h1
                dir="ltr"
                className="font-display-en text-5xl lg:text-[62px] font-bold tracking-[0.12em] text-[#F8F6F1] leading-none text-balance"
              >
                {PRESENTATION_CONTENT.projectOverview.englishTitle}
              </h1>
              <div
                dir="rtl"
                className="font-display text-3xl lg:text-[34px] font-bold text-[#DDBB82] mt-2"
              >
                {PRESENTATION_CONTENT.projectOverview.arabicTitle}
              </div>
              <div className="w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#C59B5F] to-transparent my-4" />
              <p
                dir="ltr"
                className="font-heading-en text-xs lg:text-[13px] font-semibold uppercase tracking-[0.26em] text-slate-200 max-w-2xl text-balance"
              >
                {PRESENTATION_CONTENT.projectOverview.tagline}
              </p>
            </motion.div>
          </div>

          {/* Minimal Bottom Navigation Bar */}
          <div
            dir="ltr"
            className="relative z-10 flex items-center justify-between text-xs border-t border-white/10 pt-3"
          >
            <span className="font-heading-en text-slate-300/90">
              Introduction · Business Model · Strategy · Digital Ecosystem
            </span>
            <button
              type="button"
              onClick={() => onNavigateSlide(1)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-xs hover:bg-[#DDBB82] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next: Project Members</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 02 — PROJECT MEMBERS                                         */
    /* ------------------------------------------------------------------ */
    case 'project-members':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          <div
            dir="ltr"
            className="grid grid-cols-12 gap-6 items-stretch my-auto"
          >
            {/* Team Leader Focal Podium */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="col-span-4 bg-[#0B2241] text-[#F8F6F1] border-2 border-[#C59B5F]/65 rounded-2xl p-7 flex flex-col justify-between shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-heading-en text-[11px] uppercase tracking-[0.22em] text-[#C59B5F] font-semibold">
                  Leadership
                </span>
                <Award className="w-4 h-4 text-[#C59B5F]" />
              </div>

              <div className="my-auto py-4 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-[#07162B] border-2 border-[#C59B5F] flex items-center justify-center mb-5 shadow-inner">
                  <span className="font-display-en text-2xl font-bold text-[#DDBB82]">
                    {PRESENTATION_CONTENT.team.leader.initials}
                  </span>
                </div>
                <div className="font-heading-en text-xs uppercase tracking-[0.24em] text-[#DDBB82] font-semibold mb-2">
                  {PRESENTATION_CONTENT.team.leader.role}
                </div>
                <h3 className="font-display-en text-3xl lg:text-[34px] font-bold text-[#F8F6F1] leading-tight text-balance">
                  {PRESENTATION_CONTENT.team.leader.name}
                </h3>
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[11px] font-heading-en text-slate-300">
                <span>AL MEZAN Project</span>
                <span className="font-mono-tabular text-[#C59B5F]">Lead</span>
              </div>
            </motion.div>

            {/* Five Team Members Grid (3 top + 2 bottom balanced symmetry) */}
            <div className="col-span-8 grid grid-cols-6 gap-4">
              {PRESENTATION_CONTENT.team.members.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06 + idx * 0.06, ease: EASE }}
                  className={`${
                    idx < 3 ? 'col-span-2' : 'col-span-3'
                  } bg-white/95 border border-[#0B2241]/12 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[168px]`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#0B2241]/6 border border-[#0B2241]/15 flex items-center justify-center">
                      <span className="font-display-en text-base font-bold text-[#0B2241]">
                        {member.initials}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#9C7438]">
                      {member.index}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#0B2241]/10">
                    <div className="font-heading-en text-[11px] uppercase tracking-[0.16em] text-[#4A5568] font-medium mb-1">
                      Team Member
                    </div>
                    <h3 className="font-heading-en text-lg font-bold text-[#0B2241] leading-snug">
                      {member.name}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div
            dir="rtl"
            className="text-xs text-[#4A5568] text-right border-t border-[#0B2241]/10 pt-2.5 flex items-center justify-between"
          >
            <span>فريق عمل مشروع الميزان للتطوير الرقمي والاستراتيجية التسويقية.</span>
            <span className="font-heading-en text-[11px] text-[#9C7438] font-semibold ltr-inline">
              6 Team Contributors
            </span>
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 03 — BUSINESS MODEL (9-BLOCK CANVAS)                         */
    /* ------------------------------------------------------------------ */
    case 'business-model': {
      const bmc = PRESENTATION_CONTENT.businessModel;
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-9 py-6">
          <div className="flex items-start justify-between gap-6 mb-2.5 shrink-0">
            <div className="max-w-4xl text-left" dir="ltr">
              <div className="font-heading-en text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F] mb-0.5">
                {slide.kicker}
              </div>
              <div className="flex items-baseline gap-4">
                <h2 className="font-display-en text-3xl font-bold tracking-tight text-[#F8F6F1] leading-none">
                  {slide.title}
                </h2>
                <span
                  dir="rtl"
                  className="text-xs text-slate-300 font-medium"
                >
                  {slide.subtitle}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82]">
                {slide.number} / {TOTAL_SLIDES}
              </span>
              <BrandMark variant="compact" dark />
            </div>
          </div>

          {/* Traditional 9-Block Business Model Canvas: English Headings + RTL Arabic Content */}
          <div
            dir="ltr"
            className="flex-1 min-h-0 flex flex-col gap-2.5"
          >
            {/* Upper 5 Columns (Blocks 01 - 07) */}
            <div className="grid grid-cols-10 gap-2.5 flex-1 min-h-0">
              {/* 1. KEY PARTNERS */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.03, ease: EASE }}
                className="col-span-2 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col justify-between"
              >
                <div>
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Key Partners
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      01
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-2 text-[11px] leading-[1.45] text-slate-200 text-right"
                  >
                    {bmc.keyPartners.map((item) => (
                      <li key={item.text} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>
                          {item.text}{' '}
                          {item.proposed && (
                            <span className="text-[#DDBB82]/90 text-[10px] font-medium">
                              (شراكة مقترحة)
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* 2. KEY ACTIVITIES & 3. KEY RESOURCES */}
              <div className="col-span-2 flex flex-col gap-2.5 min-h-0">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.07, ease: EASE }}
                  className="flex-1 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col"
                >
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Key Activities
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      02
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                  >
                    {bmc.keyActivities.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.11, ease: EASE }}
                  className="flex-1 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col"
                >
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Key Resources
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      03
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                  >
                    {bmc.keyResources.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* 4. VALUE PROPOSITIONS — VISUALLY PROMINENT CENTERPIECE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                className="col-span-2 bg-[#F4F1EA] text-[#0B2241] border-2 border-[#C59B5F] rounded-xl p-3.5 flex flex-col justify-between shadow-[0_14px_38px_rgba(197,155,95,0.24)]"
              >
                <div>
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-[#0B2241]/15 pb-1.5 mb-2.5"
                  >
                    <h3 className="font-heading-en text-xs font-extrabold uppercase tracking-wider text-[#0B2241]">
                      Value Propositions
                    </h3>
                    <span className="font-mono-tabular text-[11px] font-bold text-[#9C7438]">
                      04
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-2 text-[11.5px] leading-[1.45] font-medium text-[#0B2241] text-right"
                  >
                    {bmc.valuePropositions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B5F] shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  dir="rtl"
                  className="border-t border-[#0B2241]/15 pt-2 mt-2 text-[10.5px] font-semibold text-[#9C7438] text-right"
                >
                  شريك رقمي متكامل لرحلة البناء
                </div>
              </motion.div>

              {/* 5. CUSTOMER RELATIONSHIPS & 6. CHANNELS */}
              <div className="col-span-2 flex flex-col gap-2.5 min-h-0">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.18, ease: EASE }}
                  className="flex-1 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col"
                >
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Customer Relationships
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      05
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                  >
                    {bmc.customerRelationships.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.22, ease: EASE }}
                  className="flex-1 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col"
                >
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Channels
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      06
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                  >
                    {bmc.channels.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* 7. CUSTOMER SEGMENTS */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.26, ease: EASE }}
                className="col-span-2 bg-[#0B2241]/90 border border-white/15 rounded-xl p-3 flex flex-col justify-between"
              >
                <div>
                  <div
                    dir="ltr"
                    className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2.5"
                  >
                    <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                      Customer Segments
                    </h3>
                    <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                      07
                    </span>
                  </div>
                  <ul
                    dir="rtl"
                    className="space-y-2 text-[11px] leading-[1.45] text-slate-200 text-right"
                  >
                    {bmc.customerSegments.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span className="text-[#C59B5F] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Bottom 2 Columns (Blocks 08 - 09) */}
            <div className="grid grid-cols-10 gap-2.5 shrink-0">
              {/* 8. COST STRUCTURE */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
                className="col-span-5 bg-[#0B2241]/90 border border-white/15 rounded-xl px-3.5 py-2.5"
              >
                <div
                  dir="ltr"
                  className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                >
                  <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                    Cost Structure
                  </h3>
                  <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                    08
                  </span>
                </div>
                <ul
                  dir="rtl"
                  className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                >
                  {bmc.costStructure.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="text-[#C59B5F] shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 9. REVENUE STREAMS */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.34, ease: EASE }}
                className="col-span-5 bg-[#0B2241]/90 border border-[#C59B5F]/35 rounded-xl px-3.5 py-2.5"
              >
                <div
                  dir="ltr"
                  className="flex items-center justify-between border-b border-white/10 pb-1 mb-1.5"
                >
                  <h3 className="font-heading-en text-[11px] font-bold uppercase tracking-wider text-[#DDBB82]">
                    Revenue Streams
                  </h3>
                  <span className="font-mono-tabular text-[10px] text-[#C59B5F]">
                    09
                  </span>
                </div>
                <ul
                  dir="rtl"
                  className="space-y-1 text-[10.5px] leading-[1.38] text-slate-200 text-right"
                >
                  {bmc.revenueStreams.map((item) => (
                    <li key={item.text} className="flex items-start gap-1.5">
                      <span className="text-[#C59B5F] shrink-0">•</span>
                      <span>
                        {item.text}{' '}
                        {item.proposed && (
                          <span className="text-[#DDBB82]/90 text-[10px] font-medium">
                            (فرصة مستقبلية غير مؤكدة)
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          <div
            dir="rtl"
            className="text-[11px] text-[#DDBB82] text-right border-t border-white/10 pt-1.5 mt-2 shrink-0"
          >
            {bmc.note}
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 04 — PROJECT OBJECTIVE                                       */
    /* ------------------------------------------------------------------ */
    case 'project-objective': {
      const objIcons = [Award, Users, Compass, Layers, Handshake, Lightbulb];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          {/* Main Objective Focal Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="bg-[#0B2241] text-[#F8F6F1] rounded-2xl px-7 py-5 border border-[#C59B5F]/45 shadow-lg mb-4"
          >
            <div
              dir="ltr"
              className="flex items-center justify-between mb-2"
            >
              <span className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                Main Objective
              </span>
              <span className="font-mono-tabular text-[11px] text-[#DDBB82]">
                Core Project Purpose
              </span>
            </div>
            <p
              dir="rtl"
              className="text-base lg:text-[18px] font-medium leading-[1.7] text-right text-[#F8F6F1]"
            >
              «{PRESENTATION_CONTENT.projectObjective.mainObjective}»
            </p>
          </motion.div>

          {/* Six Supporting Objectives (3x2 Grid) */}
          <div
            dir="rtl"
            className="grid grid-cols-3 gap-4 my-auto"
          >
            {PRESENTATION_CONTENT.projectObjective.supportingObjectives.map(
              (obj, idx) => {
                const Icon = objIcons[idx] || Target;
                return (
                  <motion.div
                    key={obj.index}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="bg-white/95 border border-[#0B2241]/12 rounded-2xl p-4.5 flex flex-col justify-between min-h-[148px] shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#0B2241]/10 pb-2.5 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#0B2241] text-[#C59B5F] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="font-display text-[15px] font-bold text-[#0B2241] leading-snug">
                            {obj.title}
                          </h3>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-[#9C7438] shrink-0">
                          {obj.index}
                        </span>
                      </div>
                      <p className="text-xs lg:text-[13px] text-[#2D3748] leading-[1.65] text-right">
                        {obj.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              }
            )}
          </div>

          <div
            dir="rtl"
            className="bg-[#0B2241]/6 border border-[#0B2241]/12 rounded-xl px-5 py-2 text-xs text-[#0B2241] font-medium text-right flex items-center justify-between mt-3"
          >
            <span>ستة أهداف داعمة لتحويل الميزان إلى شريك رقمي متكامل في مختلف مراحل البناء.</span>
            <span className="font-heading-en text-[11px] text-[#9C7438] font-semibold ltr-inline">
              6 Supporting Objectives
            </span>
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 05 — HOW WE ACHIEVE IT (SIX IMPLEMENTATION PILLARS)          */
    /* ------------------------------------------------------------------ */
    case 'how-we-achieve-it': {
      const pillarIcons = [
        Megaphone,
        Globe,
        ShieldCheck,
        Users,
        FolderKanban,
        BarChart3,
      ];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          {/* 3-Column x 2-Row Balanced Corporate Grid */}
          <div
            dir="ltr"
            className="grid grid-cols-3 gap-4 my-auto"
          >
            {PRESENTATION_CONTENT.howWeAchieveIt.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Cpu;
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className="bg-[#0B2241]/92 border border-white/15 hover:border-[#C59B5F]/65 rounded-2xl p-4.5 flex flex-col justify-between min-h-[205px] transition-colors shadow-lg"
                >
                  <div>
                    {/* English Pillar Heading + Meaningful Icon + Tabular Index */}
                    <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-2.5 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#07162B] border border-[#C59B5F]/45 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#C59B5F]" />
                        </div>
                        <h3 className="font-heading-en text-[13.5px] font-bold text-[#F8F6F1] leading-snug text-left">
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82] shrink-0 pt-0.5">
                        {pillar.index}
                      </span>
                    </div>

                    {/* Arabic Implementation Explanation (RTL) */}
                    <p
                      dir="rtl"
                      className="text-xs lg:text-[12.5px] text-slate-200 leading-[1.68] text-right"
                    >
                      <BidiArabicText text={pillar.description} />
                    </p>
                  </div>

                  {/* Quiet Scope Qualifier */}
                  <div
                    dir="rtl"
                    className="pt-2 mt-2.5 border-t border-white/10 text-[10.5px] text-[#DDBB82]/90 text-right font-medium"
                  >
                    {pillar.scopeNote}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Accuracy & Scope Clarification Footer */}
          <div className="bg-[#0B2241]/85 border border-[#C59B5F]/35 rounded-xl px-5 py-2.5 flex items-center justify-between gap-4 mt-2">
            <p
              dir="rtl"
              className="text-[11px] text-[#DDBB82] leading-relaxed text-right"
            >
              <BidiArabicText text={PRESENTATION_CONTENT.howWeAchieveIt.closingNote} />
            </p>
            <span
              dir="ltr"
              className="font-heading-en text-[10.5px] text-slate-300 shrink-0"
            >
              6 Implementation Pillars
            </span>
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 6 (ORIGINAL SLIDE 1) — VISION & MISSION                      */
    /* ------------------------------------------------------------------ */
    case 'vision-mission':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <img
            src={BRAND_ASSETS.heroMonumentalConcrete}
            alt="Monumental architectural concrete towers at twilight"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#061326]/95 via-[#07162B]/88 to-[#07162B]/72" />

          {/* Top Editorial Bar */}
          <div
            dir="ltr"
            className="relative z-10 flex items-center justify-between text-xs border-b border-white/10 pb-3"
          >
            <span className="font-heading-en uppercase tracking-[0.25em] text-[#C59B5F] font-semibold">
              Al Mezan Cement · Corporate &amp; Marketing Strategy
            </span>
            <span className="font-mono-tabular text-[#DDBB82]">
              {slide.number} / {TOTAL_SLIDES}
            </span>
          </div>

          {/* Main Composition: Official Logo Medallion + Vision & Mission */}
          <div className="relative z-10 grid grid-cols-12 gap-8 items-center my-auto">
            {/* Logo & Main English Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="col-span-4 flex flex-col items-center text-center space-y-4"
            >
              <BrandMark variant="medallion" dark className="w-56 h-56" />
              <div dir="ltr" className="space-y-1.5">
                <div className="w-16 h-[2px] bg-[#C59B5F] mx-auto" />
                <h1 className="font-display-en text-4xl font-bold text-[#F8F6F1] tracking-tight">
                  Vision &amp; Mission
                </h1>
                <p className="font-heading-en text-[11px] uppercase tracking-[0.2em] text-[#DDBB82]">
                  Al Mezan Cement
                </p>
              </div>
            </motion.div>

            {/* Vision & Mission Cards with English Headings + Arabic Statements */}
            <div className="col-span-8 space-y-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                className="bg-[#0B2241]/85 border border-[#C59B5F]/40 rounded-2xl p-6 backdrop-blur-md shadow-xl"
              >
                <div dir="ltr" className="flex items-center justify-between mb-3">
                  <h2 className="font-display-en text-2xl lg:text-3xl font-bold text-[#DDBB82]">
                    Vision
                  </h2>
                  <span className="font-mono-tabular text-xs text-[#C59B5F]">01</span>
                </div>
                <p
                  dir="rtl"
                  className="text-lg lg:text-[19px] text-[#F8F6F1] font-medium leading-[1.7] text-right"
                >
                  «{PRESENTATION_CONTENT.vision}»
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                className="bg-[#F4F1EA]/95 border border-[#C59B5F]/45 rounded-2xl p-6 text-[#0B2241] shadow-xl"
              >
                <div dir="ltr" className="flex items-center justify-between mb-3">
                  <h2 className="font-display-en text-2xl lg:text-3xl font-bold text-[#0B2241]">
                    Mission
                  </h2>
                  <span className="font-mono-tabular text-xs text-[#9C7438] font-semibold">
                    02
                  </span>
                </div>
                <p
                  dir="rtl"
                  className="text-base lg:text-[17px] text-[#1E293B] font-medium leading-[1.72] text-right"
                >
                  «{PRESENTATION_CONTENT.mission}»
                </p>
              </motion.div>
            </div>
          </div>

          <div
            dir="ltr"
            className="relative z-10 flex items-center justify-between text-xs text-slate-300"
          >
            <span className="font-heading-en text-slate-300/90">
              Vision &amp; Mission · Strategy · Tactics · Channels · KPIs · Implementation
            </span>
            <button
              type="button"
              onClick={() => onNavigateSlide(slide.id)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-xs hover:bg-[#DDBB82] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next: Mission Pillars</span>
              <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
            </button>
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 2 — MISSION PILLARS                                          */
    /* ------------------------------------------------------------------ */
    case 'mission-pillars':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          {/* 5 Mission Pillar Cards: Top row 3, Bottom row 2 + Strategic Context Box */}
          <div className="grid grid-cols-6 gap-3.5 my-auto">
            {PRESENTATION_CONTENT.coreMissionPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className={`${
                  idx < 3 ? 'col-span-2' : 'col-span-3'
                } bg-white/95 border border-[#0B2241]/12 rounded-2xl p-4 shadow-sm flex flex-col justify-between`}
              >
                <div>
                  <div
                    dir="ltr"
                    className="flex items-center justify-between gap-2 border-b border-[#0B2241]/10 pb-2 mb-2.5"
                  >
                    <h3 className="font-heading-en text-sm font-bold text-[#0B2241] leading-snug">
                      {pillar.title}
                    </h3>
                    <span className="font-mono-tabular text-xs font-semibold text-[#9C7438] shrink-0">
                      {pillar.index}
                    </span>
                  </div>
                  <ul dir="rtl" className="space-y-1.5 text-right">
                    {pillar.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="text-xs text-[#2D3748] leading-relaxed flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B5F] shrink-0 mt-1.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Preserved Context Note on Long-Term Relationships & Responsibility */}
          <div
            dir="rtl"
            className="bg-[#0B2241] text-[#F8F6F1] rounded-xl px-5 py-3 grid grid-cols-2 gap-6 text-[11.5px] leading-relaxed mt-3"
          >
            <div>
              <span className="font-heading-en text-[#DDBB82] font-semibold ltr-inline ml-1.5">
                Long-Term Relationships:
              </span>
              <span className="text-slate-200">
                {PRESENTATION_CONTENT.missionStrategicNotes.longTermRelationships}
              </span>
            </div>
            <div className="border-r border-white/15 pr-5">
              <span className="font-heading-en text-[#DDBB82] font-semibold ltr-inline ml-1.5">
                Responsibility:
              </span>
              <span className="text-slate-200">
                {PRESENTATION_CONTENT.missionStrategicNotes.responsibility}
              </span>
            </div>
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 3 — MARKETING STRATEGY                                       */
    /* ------------------------------------------------------------------ */
    case 'marketing-strategy':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          {/* Top Overall Strategy Banner with Architectural Balance Sculpture */}
          <div className="grid grid-cols-12 gap-5 items-stretch mb-4">
            <div className="col-span-8 bg-[#0B2241] text-[#F8F6F1] rounded-2xl p-5 flex flex-col justify-between shadow-md">
              <div dir="ltr" className="flex items-center justify-between mb-2">
                <span className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                  Core Strategy Direction
                </span>
                <span className="font-mono-tabular text-[11px] text-[#DDBB82]">
                  Quality · Trust · Digital Solutions
                </span>
              </div>
              <p
                dir="rtl"
                className="text-base lg:text-[17px] font-medium leading-[1.65] text-right text-[#F8F6F1]"
              >
                {PRESENTATION_CONTENT.strategyMain}
              </p>
            </div>

            <div className="col-span-4 rounded-2xl overflow-hidden border border-[#0B2241]/15 shadow-md bg-white relative">
              <img
                src={BRAND_ASSETS.balanceSculpture}
                alt="Architectural balance sculpture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover max-h-[145px]"
              />
              <div
                dir="ltr"
                className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0B2241]/90 to-transparent px-3.5 py-2 text-[10.5px] font-heading-en text-[#DDBB82] font-medium"
              >
                From Cement Supplier → Construction Partner
              </div>
            </div>
          </div>

          {/* 5 Strategic Pillars Row */}
          <div className="space-y-2 my-auto">
            <div
              dir="ltr"
              className="font-heading-en text-[11px] uppercase tracking-[0.2em] text-[#9C7438] font-semibold"
            >
              Five Strategic Pillars
            </div>
            <div className="grid grid-cols-5 gap-3">
              {PRESENTATION_CONTENT.strategicPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className="bg-white/95 border border-[#0B2241]/12 rounded-2xl p-4 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div
                      dir="ltr"
                      className="flex items-center justify-between mb-2"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-[#9C7438]">
                        {pillar.index}
                      </span>
                    </div>
                    <h3
                      dir="ltr"
                      className="font-heading-en text-[13px] font-bold text-[#0B2241] leading-snug mb-2.5 text-left"
                    >
                      {pillar.title}
                    </h3>
                    <p
                      dir="rtl"
                      className="text-[11.5px] text-[#3A4352] leading-[1.6] text-right"
                    >
                      <BidiArabicText text={pillar.summary} />
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 4 — TACTICS: BRAND POSITIONING & CREATIVE CAMPAIGNS          */
    /* ------------------------------------------------------------------ */
    case 'tactics-brand':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          <div className="grid grid-cols-12 gap-6 items-stretch my-auto">
            {/* SCAMPER Creative Framework Panel */}
            <div className="col-span-5 bg-[#F4F1EA] text-[#0B2241] rounded-2xl p-5 flex flex-col justify-between shadow-xl">
              <div dir="ltr" className="border-b border-[#0B2241]/12 pb-3 mb-3">
                <div className="font-heading-en text-[11px] uppercase tracking-[0.2em] text-[#9C7438] font-semibold">
                  Creative Advertising Framework
                </div>
                <h3 className="font-display-en text-2xl font-bold text-[#0B2241] mt-0.5">
                  SCAMPER Concepts
                </h3>
              </div>

              <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                {PRESENTATION_CONTENT.tactics.scamperConcepts.map((c, idx) => (
                  <div
                    key={c.label}
                    className="bg-white border border-[#0B2241]/12 rounded-xl p-3.5"
                  >
                    <div
                      dir="ltr"
                      className="flex items-center justify-between mb-1"
                    >
                      <span className="font-heading-en font-bold text-sm text-[#0B2241]">
                        {c.label}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#9C7438] font-semibold">
                        0{idx + 1}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      className="text-xs text-[#3A4352] leading-relaxed text-right"
                    >
                      <BidiArabicText text={c.detail} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand Positioning Tactics List */}
            <div className="col-span-7 flex flex-col justify-between gap-2.5">
              <div
                dir="ltr"
                className="font-heading-en text-[11px] uppercase tracking-[0.2em] text-[#DDBB82] font-semibold mb-0.5"
              >
                Brand Positioning &amp; Trust Actions
              </div>
              {PRESENTATION_CONTENT.tactics.brandPositioning.map((tactic, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className="bg-[#0B2241]/85 border border-[#C59B5F]/28 rounded-xl px-5 py-3.5 flex items-start gap-3.5"
                >
                  <span className="font-mono-tabular text-xs text-[#C59B5F] font-semibold mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p
                    dir="rtl"
                    className="text-sm text-[#F8F6F1] leading-relaxed text-right"
                  >
                    <BidiArabicText text={tactic} />
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div
            dir="rtl"
            className="text-xs text-slate-300/90 text-right border-t border-white/10 pt-2.5"
          >
            <BidiArabicText text="توحيد الهوية البصرية والرسائل التسويقية لتعزيز صورة Al Mezan كعلامة موثوقة تعكس الثبات والاعتمادية." />
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 5 — TACTICS: DIGITAL TRANSFORMATION                          */
    /* ------------------------------------------------------------------ */
    case 'tactics-digital': {
      const toolIcons = [Compass, Calculator, Layers, Bot];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          {/* Platform Core Banner */}
          <div className="bg-[#C59B5F]/15 border border-[#C59B5F] rounded-2xl p-5 mb-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#07162B] border border-[#C59B5F]/50 flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6 text-[#C59B5F]" />
              </div>
              <div>
                <div
                  dir="ltr"
                  className="font-display-en text-2xl font-bold text-[#F8F6F1] text-left"
                >
                  Digital Construction Platform
                </div>
                <p
                  dir="rtl"
                  className="text-sm text-slate-200 mt-0.5 text-right leading-relaxed"
                >
                  <BidiArabicText
                    text={PRESENTATION_CONTENT.tactics.digitalTransformationPlatform}
                  />
                </p>
              </div>
            </div>
          </div>

          {/* Four Main Digital Tools */}
          <div className="grid grid-cols-2 gap-4 my-auto">
            {PRESENTATION_CONTENT.tactics.digitalTools.map((tool, idx) => {
              const Icon = toolIcons[idx] || Cpu;
              return (
                <motion.div
                  key={tool.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
                  className="bg-[#0B2241]/85 border border-white/15 hover:border-[#C59B5F]/60 rounded-2xl p-5 flex flex-col justify-between transition-colors"
                >
                  <div
                    dir="ltr"
                    className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 mb-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#07162B] border border-[#C59B5F]/40 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#C59B5F]" />
                      </div>
                      <h3 className="font-heading-en text-base font-bold text-[#F8F6F1]">
                        {tool.title}
                      </h3>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#DDBB82]">
                      {tool.index}
                    </span>
                  </div>
                  <p
                    dir="rtl"
                    className="text-sm text-slate-200 leading-relaxed text-right"
                  >
                    <BidiArabicText text={tool.detail} />
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div
            dir="rtl"
            className="text-xs text-slate-400 text-right border-t border-white/10 pt-2.5"
          >
            أدوات رقمية تفاعلية تساعد العملاء على الاختيار والتخطيط والحصول على معلومات فنية موثوقة.
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 6 — TACTICS: CUSTOMER EXPERIENCE                             */
    /* ------------------------------------------------------------------ */
    case 'tactics-cx':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          <div className="grid grid-cols-12 gap-6 items-stretch my-auto">
            {/* Four Digital Experiences */}
            <div className="col-span-7 flex flex-col justify-between">
              <div
                dir="ltr"
                className="font-heading-en text-[11px] uppercase tracking-[0.2em] text-[#9C7438] font-semibold mb-2.5"
              >
                Four Platform Digital Experiences
              </div>
              <div className="grid grid-cols-2 gap-3.5 flex-1">
                {PRESENTATION_CONTENT.tactics.customerExperience.segments.map(
                  (seg, idx) => (
                    <motion.div
                      key={seg.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                      className="bg-white/95 border border-[#0B2241]/12 rounded-2xl p-4.5 flex flex-col justify-between shadow-sm"
                    >
                      <div
                        dir="ltr"
                        className="flex items-start justify-between gap-2 border-b border-[#0B2241]/10 pb-2 mb-2.5"
                      >
                        <h3 className="font-heading-en text-sm font-bold text-[#0B2241]">
                          {seg.title}
                        </h3>
                        <span className="font-mono-tabular text-xs font-semibold text-[#9C7438]">
                          {seg.code}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-xs text-[#3A4352] leading-relaxed text-right"
                      >
                        {seg.summary}
                      </p>
                    </motion.div>
                  )
                )}
              </div>
            </div>

            {/* Workspace, Project Digital Passport & UX Enablers */}
            <div className="col-span-5 bg-[#0B2241] text-[#F8F6F1] rounded-2xl p-5 flex flex-col justify-between shadow-lg">
              <div
                dir="ltr"
                className="flex items-center justify-between border-b border-white/10 pb-3 mb-3"
              >
                <span className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                  Core Experience Enablers
                </span>
                <Users className="w-4 h-4 text-[#C59B5F]" />
              </div>

              <div className="space-y-3 flex-1 flex flex-col justify-between">
                {PRESENTATION_CONTENT.tactics.customerExperience.enablers.map(
                  (item, i) => (
                    <div
                      key={item.title}
                      className="bg-[#07162B]/80 border border-white/10 rounded-xl p-3.5"
                    >
                      <div
                        dir="ltr"
                        className="flex items-center justify-between mb-1.5"
                      >
                        <h4 className="font-heading-en text-sm font-bold text-[#DDBB82]">
                          {item.title}
                        </h4>
                        <span className="font-mono-tabular text-[11px] text-[#C59B5F]">
                          0{i + 1}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-xs text-slate-200 leading-relaxed text-right"
                      >
                        {item.detail}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div
            dir="rtl"
            className="text-xs text-[#4A5568] text-right border-t border-[#0B2241]/10 pt-2.5"
          >
            تجربة موحدة وسهلة الاستخدام متوافقة مع الأجهزة المختلفة ومصممة لاحتياجات كل فئة عملاء.
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 7 — TACTICS: INNOVATION & DIFFERENTIATION                    */
    /* ------------------------------------------------------------------ */
    case 'tactics-innovation': {
      const featureIcons = [Building2, Leaf, QrCode, Radio, Bot];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          {/* 5 Proposed Features Grid (3 top + 2 bottom for generous readability) */}
          <div className="grid grid-cols-6 gap-3.5 my-auto">
            {PRESENTATION_CONTENT.tactics.proposedFeatures.map((feat, idx) => {
              const Icon = featureIcons[idx] || Sparkles;
              return (
                <motion.div
                  key={feat.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className={`${
                    idx < 3 ? 'col-span-2' : 'col-span-3'
                  } bg-[#0B2241]/88 border border-[#C59B5F]/30 hover:border-[#C59B5F] rounded-2xl p-4 flex flex-col justify-between transition-colors`}
                >
                  <div>
                    <div
                      dir="ltr"
                      className="flex items-start justify-between gap-2 border-b border-white/10 pb-2 mb-2.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="w-4 h-4 text-[#C59B5F] shrink-0" />
                        <h3 className="font-heading-en text-sm font-bold text-[#F8F6F1] leading-snug">
                          {feat.title}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#DDBB82] shrink-0">
                        {feat.number}
                      </span>
                    </div>

                    {feat.subtitleNote && (
                      <div
                        dir="ltr"
                        className="font-mono-tabular text-[10px] text-[#C59B5F] mb-1.5 text-left"
                      >
                        {feat.subtitleNote}
                      </div>
                    )}

                    <p
                      dir="rtl"
                      className="text-xs text-slate-200 leading-[1.65] text-right"
                    >
                      <span className="text-[#DDBB82] font-semibold">مثال: </span>
                      <BidiArabicText text={feat.example} />
                    </p>
                  </div>

                  <div
                    dir="ltr"
                    className="pt-2.5 mt-2.5 border-t border-white/10 flex items-center justify-between"
                  >
                    <span className="font-heading-en text-[10px] uppercase tracking-wider text-slate-400">
                      Proposed Concept
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewFeatureIdx(idx)}
                      className="inline-flex items-center gap-1 text-[11px] font-heading-en font-medium text-[#DDBB82] hover:text-white cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Preview Mockup</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div
            dir="rtl"
            className="text-[11.5px] text-slate-300 text-right border-t border-white/10 pt-2"
          >
            تُعرض هذه الخصائص الخمس بصفتها تطويرات رقمية مقترحة لتمييز المنصة عن المواقع التقليدية لشركات الأسمنت.
          </div>

          {/* Interactive Concept Preview Overlay when judge/presenter clicks Preview Mockup */}
          {previewFeatureIdx !== null && (
            <div className="absolute inset-0 z-40 bg-[#050D1A]/85 backdrop-blur-sm flex items-center justify-center p-8">
              <div className="max-w-2xl w-full space-y-3">
                <div
                  dir="ltr"
                  className="flex items-center justify-between text-[#F8F6F1]"
                >
                  <span className="font-heading-en text-sm font-bold text-[#DDBB82]">
                    {
                      PRESENTATION_CONTENT.tactics.proposedFeatures[
                        previewFeatureIdx
                      ].title
                    }{' '}
                    — Interactive Proposed Concept
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewFeatureIdx(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B2241] border border-white/20 text-xs text-white hover:border-[#C59B5F] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close</span>
                  </button>
                </div>
                {previewFeatureIdx === 0 && <ProjectDigitalTwinMockup />}
                {previewFeatureIdx === 1 && <CarbonCalculatorMockup />}
                {previewFeatureIdx === 2 && <MaterialTraceabilityMockup />}
                {previewFeatureIdx === 3 && <PredictiveAlertsMockup />}
                {previewFeatureIdx === 4 && <TechnicalAiMockup />}
              </div>
            </div>
          )}
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 8 — TACTICS: SUSTAINABLE DEVELOPMENT                         */
    /* ------------------------------------------------------------------ */
    case 'tactics-sustainability':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <img
            src={BRAND_ASSETS.sustainableAtrium}
            alt="Sustainable architectural concrete and daylight atrium"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#F4F1EA]/90 backdrop-blur-[2px]" />

          <div className="relative z-10">
            <SlideHeader
              kicker={slide.kicker}
              title={slide.title}
              subtitle={slide.subtitle}
              number={slide.number}
              dark={false}
            />
          </div>

          <div className="relative z-10 grid grid-cols-5 gap-3.5 my-auto">
            {PRESENTATION_CONTENT.tactics.sustainableDevelopment.map(
              (tactic, idx) => (
                <motion.div
                  key={tactic.heading}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE }}
                  className="bg-white/95 border border-[#0B2241]/12 rounded-2xl p-5 flex flex-col justify-between min-h-[275px] shadow-sm"
                >
                  <div>
                    <div
                      dir="ltr"
                      className="flex items-center justify-between mb-3"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-[#9C7438]">
                        0{idx + 1}
                      </span>
                      <Leaf className="w-4 h-4 text-[#0B2241]" />
                    </div>
                    <h3
                      dir="ltr"
                      className="font-heading-en text-sm font-bold text-[#0B2241] leading-snug mb-3 text-left border-b border-[#0B2241]/10 pb-2.5"
                    >
                      {tactic.heading}
                    </h3>
                    <p
                      dir="rtl"
                      className="text-xs lg:text-[13px] text-[#1E293B] font-medium leading-[1.68] text-right"
                    >
                      <BidiArabicText text={tactic.detail} />
                    </p>
                  </div>
                </motion.div>
              )
            )}
          </div>

          <div
            dir="rtl"
            className="relative z-10 text-xs text-[#0B2241] font-medium text-right border-t border-[#0B2241]/15 pt-2.5"
          >
            إدخال مفاهيم الاستدامة ضمن التجربة الرقمية للمنصة لدعم قرارات أكثر وعيًا باستهلاك المواد والموارد.
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 14 (ORIGINAL SLIDE 9) — MARKETING CHANNELS                   */
    /* ------------------------------------------------------------------ */
    case 'marketing-channels': {
      const channelIcons = [Globe, MessageSquare, Instagram, Video, Megaphone];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          <div className="grid grid-cols-12 gap-6 items-center my-auto">
            {/* Central Ecosystem Hub */}
            <div className="col-span-4 bg-[#0B2241]/92 border border-[#C59B5F]/40 rounded-2xl p-6 text-center space-y-4 shadow-xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#C59B5F]/15 border border-[#C59B5F] flex items-center justify-center">
                <Radio className="w-7 h-7 text-[#C59B5F]" />
              </div>
              <h3
                dir="ltr"
                className="font-display-en text-2xl font-bold text-[#F8F6F1]"
              >
                Integrated Channels
              </h3>
              <p
                dir="rtl"
                className="text-xs text-slate-200 leading-relaxed"
              >
                مجموعة قنوات متكاملة تدعم تنفيذ التكتيكات التسويقية السابقة، وتجمع بين المنصة الرقمية والوعي البصري والتواصل مع الجمهور.
              </p>
              <div
                dir="ltr"
                className="pt-3 border-t border-white/10 font-heading-en text-[11px] text-[#DDBB82]"
              >
                Awareness · Education · Engagement
              </div>
            </div>

            {/* 5 Channel Rows */}
            <div className="col-span-8 space-y-3">
              {PRESENTATION_CONTENT.marketingChannels.map((ch, idx) => {
                const Icon = channelIcons[idx] || Globe;
                return (
                  <motion.div
                    key={ch.channel}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="bg-[#0B2241]/85 border border-white/12 hover:border-[#C59B5F]/50 rounded-xl px-5 py-4 flex items-center justify-between gap-6 transition-colors"
                  >
                    <div dir="ltr" className="flex items-center gap-3.5 shrink-0">
                      <span className="font-mono-tabular text-xs text-[#C59B5F] font-semibold">
                        0{idx + 1}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-[#07162B] border border-[#C59B5F]/35 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#C59B5F]" />
                      </div>
                      <h4 className="font-heading-en text-base font-bold text-[#F8F6F1]">
                        {ch.channel}
                      </h4>
                    </div>

                    <p
                      dir="rtl"
                      className="text-sm text-slate-200 font-medium text-right"
                    >
                      {ch.role}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div
            dir="rtl"
            className="text-xs text-slate-400 text-right border-t border-white/10 pt-2.5"
          >
            تنسيق متكامل بين القنوات الرقمية لدعم التواجد الفعال لأسمنت الميزان.
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 10 — PERFORMANCE MEASUREMENT                                 */
    /* ------------------------------------------------------------------ */
    case 'performance-measurement': {
      const kpiIcons = [
        Megaphone,
        TrendingUp,
        Globe,
        Cpu,
        MessageSquare,
        ShieldCheck,
      ];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9 text-[#0B2241]">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark={false}
          />

          {/* 6 KPI Cards in 3x2 Grid */}
          <div className="grid grid-cols-3 gap-4 my-auto">
            {PRESENTATION_CONTENT.performanceIndicators.map((kpi, idx) => {
              const Icon = kpiIcons[idx] || BarChart3;
              return (
                <motion.div
                  key={kpi.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                  className="bg-white/95 border border-[#0B2241]/12 rounded-2xl p-5 flex flex-col justify-between min-h-[175px] shadow-sm"
                >
                  <div>
                    <div
                      dir="ltr"
                      className="flex items-center justify-between border-b border-[#0B2241]/10 pb-2.5 mb-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0B2241] text-[#C59B5F] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading-en text-sm font-bold text-[#0B2241]">
                          {kpi.title}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-semibold text-[#9C7438]">
                        {kpi.index}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      className="text-xs lg:text-[13px] text-[#2D3748] leading-[1.68] text-right"
                    >
                      <BidiArabicText text={kpi.description} />
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div
            dir="rtl"
            className="bg-[#0B2241] text-[#F8F6F1] rounded-xl px-5 py-2.5 text-xs text-right flex items-center justify-between gap-4"
          >
            <span>
              تُستخدم هذه المؤشرات الستة لمتابعة الأداء وتقييم فعالية الحملات وتجربة المنصة بشكل مستمر دون افتراض نتائج مسبقة.
            </span>
            <span className="font-heading-en text-[11px] text-[#DDBB82] shrink-0 ltr-inline">
              6 Core KPIs
            </span>
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 11 — COMPETITIVE ADVANTAGE                                   */
    /* ------------------------------------------------------------------ */
    case 'competitive-advantage': {
      const advIcons = [Globe, Calculator, Building2, Bot, Leaf];
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-9">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          <div className="grid grid-cols-12 gap-6 items-center my-auto">
            {/* Visual Anchor Column */}
            <div className="col-span-4 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#C59B5F]/35 shadow-2xl">
                <img
                  src={BRAND_ASSETS.smartTraceability}
                  alt="Concrete specimens and quality assurance architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover"
                />
                <div className="bg-[#0B2241] p-4 space-y-2">
                  <div
                    dir="ltr"
                    className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold"
                  >
                    Value Differentiation
                  </div>
                  <p
                    dir="rtl"
                    className="text-xs text-slate-200 leading-relaxed text-right"
                  >
                    الانتقال من مجرد تقديم منتج إلى منظومة خدمات رقمية ذكية متمحورة حول المشروع والعميل.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Competitive Advantages */}
            <div className="col-span-8 space-y-2.5">
              {PRESENTATION_CONTENT.competitiveAdvantages.map((adv, idx) => {
                const Icon = advIcons[idx] || Target;
                return (
                  <motion.div
                    key={adv.title}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="bg-[#0B2241]/88 border border-[#C59B5F]/28 rounded-xl px-5 py-3.5 flex flex-col gap-1.5"
                  >
                    <div
                      dir="ltr"
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#C59B5F] shrink-0" />
                        <h3 className="font-heading-en text-sm font-bold text-[#DDBB82]">
                          {adv.title}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#C59B5F]">
                        {adv.index}
                      </span>
                    </div>
                    <p
                      dir="rtl"
                      className="text-xs lg:text-[13px] text-[#F8F6F1] leading-relaxed text-right"
                    >
                      <BidiArabicText text={adv.description} />
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div
            dir="rtl"
            className="text-xs text-slate-400 text-right border-t border-white/10 pt-2.5"
          >
            خمس مزايا تنافسية تجمع بين المنصة المتكاملة والأدوات الذكية والدعم الفني والاستدامة.
          </div>
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 12 — IMPLEMENTATION TIMELINE & BUDGET                        */
    /* ------------------------------------------------------------------ */
    case 'timeline-budget':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-10 py-7">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />

          {/* Main 2-Column Executive Layout: Left = 6-Month Timeline + 3 Priorities, Right = Budget Allocation (100%) */}
          <div className="grid grid-cols-12 gap-5 my-auto flex-1 min-h-0">
            {/* Column A: 6-Month Implementation Timeline + 3 Implementation Priorities */}
            <div className="col-span-7 flex flex-col justify-between gap-3">
              <div className="bg-[#0B2241]/85 border border-white/12 rounded-2xl p-4 flex-1 flex flex-col justify-between">
                <div
                  dir="ltr"
                  className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5"
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C59B5F]" />
                    <h3 className="font-heading-en text-xs uppercase tracking-[0.18em] text-[#DDBB82] font-bold">
                      6-Month Implementation Timeline (Estimate)
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-[10.5px] text-slate-300">
                    Months 01 – 06
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {PRESENTATION_CONTENT.implementation.timeline.map((m, idx) => (
                    <motion.div
                      key={m.month}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                      className="bg-[#07162B]/85 border border-white/10 rounded-xl p-2.5"
                    >
                      <div
                        dir="ltr"
                        className="flex items-center justify-between gap-1 mb-1"
                      >
                        <span className="font-mono-tabular text-[10px] font-bold text-[#C59B5F]">
                          {m.month}
                        </span>
                        <span className="font-heading-en text-[11px] font-bold text-[#F8F6F1] truncate">
                          {m.title}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-[10.5px] text-slate-300 leading-[1.48] text-right"
                      >
                        <BidiArabicText text={m.detail} />
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Three Implementation Priorities */}
              <div className="grid grid-cols-3 gap-2.5">
                {PRESENTATION_CONTENT.implementation.implementationPriorities.map(
                  (prio) => (
                    <div
                      key={prio.title}
                      className="bg-[#F4F1EA] text-[#0B2241] rounded-xl p-3 border border-[#C59B5F]/40"
                    >
                      <div
                        dir="ltr"
                        className="flex items-center justify-between mb-1"
                      >
                        <span className="font-heading-en text-[11px] font-bold text-[#0B2241] truncate">
                          {prio.title}
                        </span>
                        <span className="font-mono-tabular text-[10px] font-bold text-[#9C7438]">
                          {prio.index}
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-[10.5px] text-[#3A4352] leading-snug text-right"
                      >
                        {prio.detail}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Column B: Budget Allocation (Exact 100%) & Priorities Toggle */}
            <div className="col-span-5 bg-[#0B2241]/92 border border-[#C59B5F]/35 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div
                  dir="ltr"
                  className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5 mb-3"
                >
                  <div className="flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-[#C59B5F]" />
                    <h3 className="font-heading-en text-xs uppercase tracking-[0.16em] text-[#DDBB82] font-bold">
                      Budget Allocation
                    </h3>
                  </div>

                  {/* Clean Segmented Toggle between Exact Allocation Table & Budget Priorities */}
                  <div className="flex items-center gap-1 bg-[#07162B] p-0.5 rounded-lg border border-white/10">
                    <button
                      type="button"
                      onClick={() => setBudgetView('allocation')}
                      className={`px-2 py-1 rounded text-[10px] font-heading-en font-semibold transition-colors cursor-pointer ${
                        budgetView === 'allocation'
                          ? 'bg-[#C59B5F] text-[#07162B]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Allocation (100%)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBudgetView('priorities')}
                      className={`px-2 py-1 rounded text-[10px] font-heading-en font-semibold transition-colors cursor-pointer ${
                        budgetView === 'priorities'
                          ? 'bg-[#C59B5F] text-[#07162B]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Priorities
                    </button>
                  </div>
                </div>

                {budgetView === 'allocation' ? (
                  <div dir="ltr" className="space-y-2.5">
                    {PRESENTATION_CONTENT.implementation.budgetAllocation.map(
                      (item) => (
                        <div key={item.category} className="space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-heading-en text-slate-200 font-medium truncate pr-2">
                              {item.category}
                            </span>
                            <span className="font-mono-tabular font-bold text-[#DDBB82] shrink-0">
                              {item.percent}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-[#07162B] rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(item.percent / 30) * 100}%` }}
                              transition={{ duration: 0.6, ease: EASE }}
                              className="h-full rounded-full bg-gradient-to-r from-[#C59B5F] to-[#DDBB82]"
                            />
                          </div>
                        </div>
                      )
                    )}

                    <div className="flex items-center justify-between border-t border-white/15 pt-2.5 mt-2 text-xs">
                      <span className="font-heading-en font-bold text-[#F8F6F1]">
                        Total Estimated Allocation
                      </span>
                      <span className="font-mono-tabular font-bold text-[#C59B5F]">
                        100%
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div
                      dir="ltr"
                      className="font-heading-en text-[11px] font-semibold text-[#C59B5F] mb-1"
                    >
                      Budget Priorities &amp; Management
                    </div>
                    <ul dir="rtl" className="space-y-2 text-right">
                      {PRESENTATION_CONTENT.implementation.budgetPriorities.map(
                        (prio, i) => (
                          <li
                            key={i}
                            className="text-[11.5px] text-slate-200 leading-relaxed flex items-start gap-2"
                          >
                            <span className="font-mono-tabular text-[10px] text-[#C59B5F] font-semibold mt-0.5 shrink-0">
                              0{i + 1}
                            </span>
                            <span>{prio}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {/* Export CTA inside final slide */}
              <div
                dir="ltr"
                className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-2"
              >
                <span className="font-heading-en text-[10px] text-slate-400">
                  {SLIDES.length}-Slide Executive Deck
                </span>
                <button
                  type="button"
                  onClick={onOpenGoogleSlides}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-[11px] hover:bg-[#DDBB82] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Export to Google Slides</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mandatory Planning Estimates Disclaimer */}
          <div
            dir="rtl"
            className="mt-2.5 bg-[#07162B]/90 border border-[#C59B5F]/35 rounded-xl px-4 py-2 text-[11px] text-[#DDBB82] leading-relaxed text-right"
          >
            {PRESENTATION_CONTENT.implementation.planningDisclaimer}
          </div>
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDE 18 — SOCIAL MEDIA OVERVIEW                          */
    /* ------------------------------------------------------------------ */
    case 'social-media-overview': {
      const facebookSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-facebook-1'
      );
      const linkedinSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-linkedin-1'
      );
      const youtubeSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-youtube-1'
      );
      const tiktokSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-tiktok-1'
      );
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <SocialMediaShowcase
            mode="overview"
            onSelectFacebook={
              facebookSlideIdx >= 0
                ? () => onNavigateSlide(facebookSlideIdx)
                : undefined
            }
            onSelectLinkedIn={
              linkedinSlideIdx >= 0
                ? () => onNavigateSlide(linkedinSlideIdx)
                : undefined
            }
            onSelectYouTube={
              youtubeSlideIdx >= 0
                ? () => onNavigateSlide(youtubeSlideIdx)
                : undefined
            }
            onSelectTikTok={
              tiktokSlideIdx >= 0
                ? () => onNavigateSlide(tiktokSlideIdx)
                : undefined
            }
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDES 19–21 — FACEBOOK SHOWCASE (PARTS 1, 2, 3)          */
    /* ------------------------------------------------------------------ */
    case 'social-facebook-1':
    case 'social-facebook-2':
    case 'social-facebook-3': {
      const overviewSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-media-overview'
      );
      const fb1Idx = SLIDES.findIndex((s) => s.layoutType === 'social-facebook-1');
      const fb2Idx = SLIDES.findIndex((s) => s.layoutType === 'social-facebook-2');
      const fb3Idx = SLIDES.findIndex((s) => s.layoutType === 'social-facebook-3');
      const part: 1 | 2 | 3 =
        slide.layoutType === 'social-facebook-1'
          ? 1
          : slide.layoutType === 'social-facebook-2'
            ? 2
            : 3;

      const prevIdx = part === 2 ? fb1Idx : part === 3 ? fb2Idx : -1;
      const nextIdx = part === 1 ? fb2Idx : part === 2 ? fb3Idx : -1;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <SocialMediaShowcase
            mode="facebook"
            part={part}
            onBackToOverview={
              overviewSlideIdx >= 0
                ? () => onNavigateSlide(overviewSlideIdx)
                : undefined
            }
            onPrevPart={prevIdx >= 0 ? () => onNavigateSlide(prevIdx) : undefined}
            onNextPart={nextIdx >= 0 ? () => onNavigateSlide(nextIdx) : undefined}
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDES 22–24 — LINKEDIN SHOWCASE (PARTS 1, 2, 3)          */
    /* ------------------------------------------------------------------ */
    case 'social-linkedin-1':
    case 'social-linkedin-2':
    case 'social-linkedin-3': {
      const overviewSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-media-overview'
      );
      const li1Idx = SLIDES.findIndex((s) => s.layoutType === 'social-linkedin-1');
      const li2Idx = SLIDES.findIndex((s) => s.layoutType === 'social-linkedin-2');
      const li3Idx = SLIDES.findIndex((s) => s.layoutType === 'social-linkedin-3');
      const part: 1 | 2 | 3 =
        slide.layoutType === 'social-linkedin-1'
          ? 1
          : slide.layoutType === 'social-linkedin-2'
            ? 2
            : 3;

      const prevIdx = part === 2 ? li1Idx : part === 3 ? li2Idx : -1;
      const nextIdx = part === 1 ? li2Idx : part === 2 ? li3Idx : -1;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <SocialMediaShowcase
            mode="linkedin"
            part={part}
            onBackToOverview={
              overviewSlideIdx >= 0
                ? () => onNavigateSlide(overviewSlideIdx)
                : undefined
            }
            onPrevPart={prevIdx >= 0 ? () => onNavigateSlide(prevIdx) : undefined}
            onNextPart={nextIdx >= 0 ? () => onNavigateSlide(nextIdx) : undefined}
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* INSERTED SLIDES 25–26 — YOUTUBE SHOWCASE (1 VIDEO PER SLIDE)       */
    /* ------------------------------------------------------------------ */
    case 'social-youtube-1':
    case 'social-youtube-2': {
      const overviewSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-media-overview'
      );
      const yt1Idx = SLIDES.findIndex((s) => s.layoutType === 'social-youtube-1');
      const yt2Idx = SLIDES.findIndex((s) => s.layoutType === 'social-youtube-2');
      const part: 1 | 2 = slide.layoutType === 'social-youtube-1' ? 1 : 2;

      const prevIdx = part === 2 ? yt1Idx : -1;
      const nextIdx = part === 1 ? yt2Idx : -1;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <SocialMediaShowcase
            mode="youtube"
            part={part}
            onBackToOverview={
              overviewSlideIdx >= 0
                ? () => onNavigateSlide(overviewSlideIdx)
                : undefined
            }
            onPrevPart={prevIdx >= 0 ? () => onNavigateSlide(prevIdx) : undefined}
            onNextPart={nextIdx >= 0 ? () => onNavigateSlide(nextIdx) : undefined}
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* INSERTED SLIDES 27–28 — TIKTOK SHOWCASE (1 VIDEO PER SLIDE)        */
    /* ------------------------------------------------------------------ */
    case 'social-tiktok-1':
    case 'social-tiktok-2': {
      const overviewSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-media-overview'
      );
      const tt1Idx = SLIDES.findIndex((s) => s.layoutType === 'social-tiktok-1');
      const tt2Idx = SLIDES.findIndex((s) => s.layoutType === 'social-tiktok-2');
      const part: 1 | 2 = slide.layoutType === 'social-tiktok-1' ? 1 : 2;

      const prevIdx = part === 2 ? tt1Idx : -1;
      const nextIdx = part === 1 ? tt2Idx : -1;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <SocialMediaShowcase
            mode="tiktok"
            part={part}
            onBackToOverview={
              overviewSlideIdx >= 0
                ? () => onNavigateSlide(overviewSlideIdx)
                : undefined
            }
            onPrevPart={prevIdx >= 0 ? () => onNavigateSlide(prevIdx) : undefined}
            onNextPart={nextIdx >= 0 ? () => onNavigateSlide(nextIdx) : undefined}
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* SLIDE 27 — PAID CAMPAIGN PERFORMANCE (META ADS MANAGER)            */
    /* ------------------------------------------------------------------ */
    case 'facebook-paid-campaign':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <FacebookCampaignResultsShowcase variant="paid-campaign" />
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 28 — FACEBOOK PAGE PERFORMANCE (BUSINESS SUITE)              */
    /* ------------------------------------------------------------------ */
    case 'facebook-page-performance':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <FacebookCampaignResultsShowcase variant="page-performance" />
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDE 34 — LINKEDIN ORGANIC PERFORMANCE (LINKEDIN PAGE ANALYTICS)  */
    /* ------------------------------------------------------------------ */
    case 'linkedin-organic-performance':
      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <LinkedInCampaignResultsShowcase />
        </div>
      );

    /* ------------------------------------------------------------------ */
    /* SLIDES 31–33 — FACEBOOK MESSAGES & CUSTOMER INQUIRIES              */
    /* ------------------------------------------------------------------ */
    case 'facebook-messages-1':
    case 'facebook-messages-2':
    case 'facebook-messages-3': {
      const overviewSlideIdx = SLIDES.findIndex(
        (s) => s.layoutType === 'social-media-overview'
      );
      const m1Idx = SLIDES.findIndex((s) => s.layoutType === 'facebook-messages-1');
      const m2Idx = SLIDES.findIndex((s) => s.layoutType === 'facebook-messages-2');
      const m3Idx = SLIDES.findIndex((s) => s.layoutType === 'facebook-messages-3');
      const part: 1 | 2 | 3 =
        slide.layoutType === 'facebook-messages-1'
          ? 1
          : slide.layoutType === 'facebook-messages-2'
            ? 2
            : 3;

      const prevIdx = part === 2 ? m1Idx : part === 3 ? m2Idx : -1;
      const nextIdx = part === 1 ? m2Idx : part === 2 ? m3Idx : -1;

      return (
        <div className="relative h-full w-full flex flex-col justify-between px-12 py-8">
          <SlideHeader
            kicker={slide.kicker}
            title={slide.title}
            subtitle={slide.subtitle}
            number={slide.number}
            dark
          />
          <FacebookMessagesShowcase
            part={part}
            onBackToOverview={
              overviewSlideIdx >= 0
                ? () => onNavigateSlide(overviewSlideIdx)
                : undefined
            }
            onPrevPart={prevIdx >= 0 ? () => onNavigateSlide(prevIdx) : undefined}
            onNextPart={nextIdx >= 0 ? () => onNavigateSlide(nextIdx) : undefined}
          />
        </div>
      );
    }

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDES 35–39 — HOW WE CAN IMPROVE – RECOMMENDATIONS       */
    /* ------------------------------------------------------------------ */
    case 'rec-content-strategy':
      return (
        <RecommendationsSlide slide={slide} sectionKey="contentStrategy" />
      );

    case 'rec-product-improvement':
      return (
        <RecommendationsSlide slide={slide} sectionKey="productImprovement" />
      );

    case 'rec-marketing-budget':
      return (
        <RecommendationsSlide slide={slide} sectionKey="marketingBudget" />
      );

    case 'rec-customer-engagement':
      return (
        <RecommendationsSlide slide={slide} sectionKey="customerEngagement" />
      );

    case 'rec-performance-tracking':
      return (
        <RecommendationsSlide slide={slide} sectionKey="performanceTracking" />
      );

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDES 40–44 — CAMPAIGN PLANNING                          */
    /* ------------------------------------------------------------------ */
    case 'campaign-objectives':
    case 'campaign-actual':
    case 'campaign-proposed':
    case 'campaign-targeting':
    case 'campaign-optimization':
      return (
        <CampaignPlanningSlide
          slide={slide}
          layoutType={slide.layoutType}
        />
      );

    /* ------------------------------------------------------------------ */
    /* APPENDED SLIDES 45–50 — AL MEZAN DIGITAL PLATFORM                  */
    /* ------------------------------------------------------------------ */
    case 'platform-landing-showcase':
    case 'platform-overview':
    case 'platform-b2c':
    case 'platform-b2b':
    case 'platform-value':
    case 'platform-explore':
      return (
        <DigitalPlatformSlide
          slide={slide}
          layoutType={slide.layoutType}
        />
      );
  }
};
