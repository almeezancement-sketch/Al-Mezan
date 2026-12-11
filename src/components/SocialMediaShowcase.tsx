import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  Video as VideoIcon,
  X,
} from 'lucide-react';
import { PRESENTATION_CONTENT } from '../data/presentationData';

const EASE = [0.22, 1, 0.36, 1] as const;

type SocialPlatformId = 'facebook' | 'linkedin' | 'youtube' | 'tiktok';

const PlatformBrandIcon: React.FC<{
  id: SocialPlatformId;
  size?: 'lg' | 'sm';
}> = ({ id, size = 'lg' }) => {
  const iconDim = size === 'lg' ? 'w-9 h-9' : 'w-4 h-4';

  switch (id) {
    case 'facebook':
      return (
        <div
          className={`flex items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-[0_10px_28px_rgba(24,119,242,0.35)] border border-white/25 ${
            size === 'lg' ? 'w-16 h-16' : 'w-8 h-8 rounded-lg'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={iconDim}
            aria-hidden="true"
          >
            <path d="M13.5 21v-7.5h2.55l.38-2.95H13.5V8.66c0-.85.24-1.43 1.46-1.43h1.56V4.59c-.27-.04-1.2-.12-2.28-.12-2.25 0-3.79 1.38-3.79 3.9v2.18H7.9v2.95h2.55V21h3.05z" />
          </svg>
        </div>
      );
    case 'linkedin':
      return (
        <div
          className={`flex items-center justify-center rounded-2xl bg-[#0A66C2] text-white shadow-[0_10px_24px_rgba(10,102,194,0.28)] border border-white/20 ${
            size === 'lg' ? 'w-16 h-16' : 'w-8 h-8 rounded-lg'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={iconDim}
            aria-hidden="true"
          >
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
        </div>
      );
    case 'youtube':
      return (
        <div
          className={`flex items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-[0_10px_24px_rgba(255,0,0,0.26)] border border-white/20 ${
            size === 'lg' ? 'w-16 h-16' : 'w-8 h-8 rounded-lg'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={iconDim}
            aria-hidden="true"
          >
            <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47a2.75 2.75 0 0 0-1.94 1.94C1.95 8.9 1.95 12 1.95 12s0 3.1.47 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94c.47-1.71.47-4.81.47-4.81s0-3.1-.47-4.81zM9.98 15.02V8.98L15.22 12l-5.24 3.02z" />
          </svg>
        </div>
      );
    case 'tiktok':
      return (
        <div
          className={`flex items-center justify-center rounded-2xl bg-[#0F172A] text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)] border border-white/25 ${
            size === 'lg' ? 'w-16 h-16' : 'w-8 h-8 rounded-lg'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={iconDim}
            aria-hidden="true"
          >
            <path
              d="M15.8 3.5c.4 1.9 1.7 3.3 3.6 3.7v2.6c-1.4-.1-2.7-.5-3.8-1.3v5.9a5.4 5.4 0 1 1-4.7-5.35v2.7a2.75 2.75 0 1 0 2 2.65V3.5h2.9z"
              fill="#25F4EE"
              transform="translate(-0.6, -0.4)"
            />
            <path
              d="M15.8 3.5c.4 1.9 1.7 3.3 3.6 3.7v2.6c-1.4-.1-2.7-.5-3.8-1.3v5.9a5.4 5.4 0 1 1-4.7-5.35v2.7a2.75 2.75 0 1 0 2 2.65V3.5h2.9z"
              fill="#FE2C55"
              transform="translate(0.6, 0.4)"
            />
            <path
              d="M15.8 3.5c.4 1.9 1.7 3.3 3.6 3.7v2.6c-1.4-.1-2.7-.5-3.8-1.3v5.9a5.4 5.4 0 1 1-4.7-5.35v2.7a2.75 2.75 0 1 0 2 2.65V3.5h2.9z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
  }
};

interface SocialMediaShowcaseProps {
  mode?: 'overview' | 'facebook' | 'linkedin' | 'youtube' | 'tiktok';
  part?: 1 | 2 | 3;
  facebookPart?: 1 | 2 | 3;
  onSelectFacebook?: () => void;
  onSelectLinkedIn?: () => void;
  onSelectYouTube?: () => void;
  onSelectTikTok?: () => void;
  onBackToOverview?: () => void;
  onPrevPart?: () => void;
  onNextPart?: () => void;
}

export const SocialMediaShowcase: React.FC<SocialMediaShowcaseProps> = ({
  mode = 'overview',
  part,
  facebookPart = 1,
  onSelectFacebook,
  onSelectLinkedIn,
  onSelectYouTube,
  onSelectTikTok,
  onBackToOverview,
  onPrevPart,
  onNextPart,
}) => {
  const activePart = part ?? facebookPart;
  const [activePlatform, setActivePlatform] = useState<
    'overview' | 'facebook' | 'linkedin' | 'youtube' | 'tiktok'
  >(mode !== 'overview' && activePart > 1 ? mode : 'overview');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setLightboxIdx(null);
    if (
      mode === 'facebook' ||
      mode === 'linkedin' ||
      mode === 'youtube' ||
      mode === 'tiktok'
    ) {
      if (activePart === 1) {
        setActivePlatform('overview');
        const timer = window.setTimeout(() => {
          setActivePlatform(mode);
        }, 160);
        return () => window.clearTimeout(timer);
      }
      setActivePlatform(mode);
      return;
    }
    setActivePlatform('overview');
  }, [mode, activePart]);

  const handleSelectPlatform = (
    id: 'facebook' | 'linkedin' | 'youtube' | 'tiktok'
  ) => {
    if (mode === 'overview') {
      if (id === 'facebook' && onSelectFacebook) {
        onSelectFacebook();
        return;
      }
      if (id === 'linkedin' && onSelectLinkedIn) {
        onSelectLinkedIn();
        return;
      }
      if (id === 'youtube' && onSelectYouTube) {
        onSelectYouTube();
        return;
      }
      if (id === 'tiktok' && onSelectTikTok) {
        onSelectTikTok();
        return;
      }
    }
    setActivePlatform(id);
  };

  const handleBackToOverview = () => {
    if (onBackToOverview) {
      onBackToOverview();
    } else {
      setActivePlatform('overview');
    }
  };

  const { platforms, facebook, linkedin, youtube, tiktok } =
    PRESENTATION_CONTENT.socialMediaShowcase;
  const currentDetailPlatform: 'facebook' | 'linkedin' | 'youtube' | 'tiktok' =
    activePlatform === 'linkedin'
      ? 'linkedin'
      : activePlatform === 'youtube'
        ? 'youtube'
        : activePlatform === 'tiktok'
          ? 'tiktok'
          : 'facebook';
  const activeData =
    currentDetailPlatform === 'linkedin'
      ? linkedin
      : currentDetailPlatform === 'youtube'
        ? youtube
        : currentDetailPlatform === 'tiktok'
          ? tiktok
          : facebook;
  const platformIndexLabel =
    currentDetailPlatform === 'linkedin'
      ? '02 / 04'
      : currentDetailPlatform === 'youtube'
        ? '03 / 04'
        : currentDetailPlatform === 'tiktok'
          ? '04 / 04'
          : '01 / 04';
  const isVideoPlatform =
    currentDetailPlatform === 'youtube' || currentDetailPlatform === 'tiktok';
  const secondaryPlatforms = platforms.filter(
    (p) => p.id !== currentDetailPlatform
  );
  const screenshots = isVideoPlatform
    ? []
    : currentDetailPlatform === 'linkedin'
      ? linkedin.screenshots
      : facebook.screenshots;
  const platformVideos =
    currentDetailPlatform === 'tiktok' ? tiktok.videos : youtube.videos;
  const activeVideo =
    platformVideos[Math.min(Math.max(activePart - 1, 0), platformVideos.length - 1)];

  const partRange =
    activePart === 1
      ? ([0, 3] as const)
      : activePart === 2
        ? ([3, 6] as const)
        : ([6, screenshots.length] as const);
  const visibleScreenshots = screenshots.slice(partRange[0], partRange[1]);
  const partIndicator = isVideoPlatform
    ? `0${activePart}/0${platformVideos.length}`
    : `0${activePart}/03`;

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <LayoutGroup id="social-media-presence-morph">
      <div className="flex-1 min-h-0 flex flex-col justify-between relative">
        {activePlatform === 'overview' ? (
          /* -------------------------------------------------------------- */
          /* INITIAL 4-PLATFORM OVERVIEW                                    */
          /* -------------------------------------------------------------- */
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="bg-[#0B2241]/85 border border-[#C59B5F]/35 rounded-xl px-5 py-3 flex items-center justify-between gap-6 mb-4"
            >
              <p
                dir="rtl"
                className="text-sm text-[#F8F6F1] font-medium text-right leading-relaxed"
              >
                الحضور الرقمي لأسمنت الميزان عبر المنصات الاجتماعية الأربع لدعم الوعي بالعلامة التجارية، بناء الثقة، والتواصل مع مختلف شرائح البناء.
              </p>
              <span
                dir="ltr"
                className="font-heading-en text-[11px] uppercase tracking-[0.18em] text-[#DDBB82] font-semibold shrink-0"
              >
                4 Core Platforms
              </span>
            </motion.div>

            <div
              dir="ltr"
              className="grid grid-cols-4 gap-5 my-auto"
            >
              {platforms.map((platform, idx) => {
                const isReady =
                  platform.id === 'facebook' ||
                  platform.id === 'linkedin' ||
                  platform.id === 'youtube' ||
                  platform.id === 'tiktok';
                const targetId: 'facebook' | 'linkedin' | 'youtube' | 'tiktok' =
                  platform.id === 'linkedin'
                    ? 'linkedin'
                    : platform.id === 'youtube'
                      ? 'youtube'
                      : platform.id === 'tiktok'
                        ? 'tiktok'
                        : 'facebook';
                return (
                  <motion.div
                    key={platform.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.06,
                      ease: EASE,
                    }}
                    className={`rounded-2xl p-6 flex flex-col justify-between min-h-[305px] transition-colors ${
                      isReady
                        ? 'bg-[#0B2241]/95 border-2 border-[#C59B5F]/75 shadow-[0_18px_42px_rgba(0,0,0,0.45)] cursor-pointer hover:border-[#DDBB82]'
                        : 'bg-[#0B2241]/78 border border-white/15 opacity-90'
                    }`}
                    onClick={isReady ? () => handleSelectPlatform(targetId) : undefined}
                    role={isReady ? 'button' : undefined}
                    tabIndex={isReady ? 0 : undefined}
                    onKeyDown={
                      isReady
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectPlatform(targetId);
                            }
                          }
                        : undefined
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        {/* Shared-element layoutId moves this exact icon smoothly to the fixed left slot */}
                        <motion.div
                          layoutId={`social-icon-${platform.id}`}
                          transition={{ duration: 0.72, ease: EASE }}
                        >
                          <PlatformBrandIcon id={platform.id} size="lg" />
                        </motion.div>
                        <span className="font-mono-tabular text-xs font-semibold text-[#DDBB82]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-display-en text-2xl font-bold text-[#F8F6F1] mb-2">
                        {platform.name}
                      </h3>

                      <div className="font-heading-en text-xs font-semibold text-[#C59B5F] leading-snug mb-3">
                        {platform.purposeEn}
                      </div>

                      <p
                        dir="rtl"
                        className="text-xs text-slate-200 leading-[1.65] text-right"
                      >
                        {platform.purposeAr}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-white/12 flex items-center justify-between">
                      {isReady ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectPlatform(targetId);
                          }}
                          className="w-full inline-flex items-center justify-between text-xs font-heading-en font-semibold text-[#DDBB82] hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Explore {platform.name}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <span className="font-heading-en text-[11px] text-slate-400">
                          Upcoming Platform Section
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div
              dir="ltr"
              className="flex items-center justify-between border-t border-white/10 pt-3 mt-3 text-xs gap-4"
            >
              <span
                dir="rtl"
                className="text-slate-300 text-right"
              >
                اضغط على <span className="ltr-inline font-semibold text-[#DDBB82]">Facebook</span> أو <span className="ltr-inline font-semibold text-[#DDBB82]">LinkedIn</span> أو <span className="ltr-inline font-semibold text-[#DDBB82]">YouTube</span> أو <span className="ltr-inline font-semibold text-[#DDBB82]">TikTok</span> لعرض تفاصيل الحساب الرسمي والمحتوى المنشور.
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelectPlatform('facebook')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-[11px] hover:bg-[#DDBB82] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Facebook Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPlatform('linkedin')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/75 text-[#DDBB82] font-heading-en font-semibold text-[11px] hover:border-[#DDBB82] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>LinkedIn Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPlatform('youtube')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/75 text-[#DDBB82] font-heading-en font-semibold text-[11px] hover:border-[#DDBB82] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>YouTube Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPlatform('tiktok')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/75 text-[#DDBB82] font-heading-en font-semibold text-[11px] hover:border-[#DDBB82] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>TikTok Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* -------------------------------------------------------------- */
          /* DETAIL TRANSITION STATE — DOCKED LEFT ICON + GALLERY           */
          /* -------------------------------------------------------------- */
          <div
            dir="ltr"
            className="flex-1 min-h-0 flex items-stretch gap-5"
          >
            {/* Fixed Left Side Panel keeping moved Platform Icon visible */}
            <div className="w-[252px] shrink-0 bg-[#0B2241]/95 border border-[#C59B5F]/45 rounded-2xl p-5 flex flex-col justify-between shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <motion.div
                    layoutId={`social-icon-${currentDetailPlatform}`}
                    transition={{ duration: 0.72, ease: EASE }}
                  >
                    <PlatformBrandIcon id={currentDetailPlatform} size="lg" />
                  </motion.div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#C59B5F]">
                    {platformIndexLabel}
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
                  className="space-y-2.5"
                >
                  <div>
                    <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                      Platform
                    </div>
                    <h3 className="font-display-en text-2xl font-bold text-[#F8F6F1]">
                      {activeData.platform}
                    </h3>
                    <div
                      dir="rtl"
                      className="text-xs font-medium text-slate-300 text-right mt-0.5"
                    >
                      {activeData.pageName}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-2.5">
                    <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold mb-1">
                      Purpose
                    </div>
                    <div className="font-heading-en text-xs font-bold text-[#DDBB82] leading-snug">
                      {activeData.purposeEn}
                    </div>
                    <p
                      dir="rtl"
                      className="text-[11px] text-slate-300 leading-relaxed text-right mt-1"
                    >
                      {activeData.purposeAr}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-2.5">
                    <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold mb-1">
                      {currentDetailPlatform === 'youtube'
                        ? 'Official Channel'
                        : currentDetailPlatform === 'tiktok'
                          ? 'Official TikTok'
                          : 'Official Page'}
                    </div>
                    <a
                      href={activeData.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-[11px] font-heading-en text-[#DDBB82] hover:text-white underline underline-offset-2 break-all transition-colors line-clamp-3"
                    >
                      <span>{activeData.pageUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" />
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Minimized Remaining Three Platforms + Return Control */}
              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="font-heading-en text-[10px] uppercase tracking-wider text-slate-400">
                    Other Channels
                  </span>
                  <div className="flex items-center gap-1.5 opacity-40">
                    {secondaryPlatforms.map((sec) => (
                      <motion.div
                        key={sec.id}
                        layoutId={`social-icon-${sec.id}`}
                        transition={{ duration: 0.65, ease: EASE }}
                        title={sec.ready ? sec.name : `${sec.name} (Upcoming)`}
                      >
                        <PlatformBrandIcon id={sec.id} size="sm" />
                      </motion.div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBackToOverview}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-xs font-heading-en font-semibold text-slate-200 hover:border-[#C59B5F] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Overview</span>
                </button>
              </div>
            </div>

            {/* Right Area: Published Content Gallery from Uploaded Screenshots */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              className="flex-1 min-w-0 bg-[#0B2241]/78 border border-white/12 rounded-2xl p-4 flex flex-col justify-between"
            >
              {/* Gallery Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 shrink-0">
                <div>
                  <div className="font-heading-en text-[10.5px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                    {isVideoPlatform
                      ? 'Official Video Showcase'
                      : 'Published Content Gallery'}
                  </div>
                  <div
                    dir="rtl"
                    className="text-xs text-slate-200 font-medium text-right mt-0.5"
                  >
                    {currentDetailPlatform === 'linkedin' ? (
                      <>
                        نماذج فعلية من منشورات صفحة <span className="ltr-inline font-semibold text-[#DDBB82]">{activeData.pageName}</span> الرسمية على لينكدإن
                      </>
                    ) : currentDetailPlatform === 'youtube' ? (
                      <>
                        عرض فيديو رسمي من قناة <span className="ltr-inline font-semibold text-[#DDBB82]">{activeData.pageName}</span> على يوتيوب
                      </>
                    ) : currentDetailPlatform === 'tiktok' ? (
                      <>
                        عرض فيديو رسمي من حساب <span className="ltr-inline font-semibold text-[#DDBB82]">{activeData.pageName}</span> على تيك توك
                      </>
                    ) : (
                      <>
                        نماذج فعلية من منشورات صفحة <span className="ltr-inline font-semibold text-[#DDBB82]">{activeData.pageName}</span> الرسمية على فيسبوك
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onPrevPart}
                      disabled={!onPrevPart}
                      aria-label={`Previous ${activeData.platform} showcase slide`}
                      title="Previous Part"
                      className="p-1.5 rounded-lg border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#DDBB82] px-1.5">
                      {partIndicator}
                    </span>
                    <button
                      type="button"
                      onClick={onNextPart}
                      disabled={!onNextPart}
                      aria-label={`Next ${activeData.platform} showcase slide`}
                      title="Next Part"
                      className="p-1.5 rounded-lg border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#DDBB82]">
                    {isVideoPlatform
                      ? `${platformVideos.length} Videos`
                      : `${screenshots.length} Published Posts`}
                  </span>
                  <a
                    href={activeData.pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white font-heading-en font-semibold text-[11px] transition-colors whitespace-nowrap ${
                      currentDetailPlatform === 'linkedin'
                        ? 'bg-[#0A66C2] hover:bg-[#0958A8]'
                        : currentDetailPlatform === 'youtube'
                          ? 'bg-[#FF0000] hover:bg-[#DC2626]'
                          : currentDetailPlatform === 'tiktok'
                            ? 'bg-[#0F172A] border border-white/25 hover:border-[#25F4EE]'
                            : 'bg-[#1877F2] hover:bg-[#166FE5]'
                    }`}
                  >
                    <span>
                      {currentDetailPlatform === 'youtube'
                        ? 'Visit Channel'
                        : currentDetailPlatform === 'tiktok'
                          ? 'Visit TikTok'
                          : 'Visit Page'}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {isVideoPlatform ? (
                /* Dedicated Single-Video Player Stage (1 Video per Slide, Original Aspect Ratio Preserved) */
                <div className="flex-1 min-h-0 flex flex-col justify-between bg-[#061326] border border-white/12 rounded-xl p-3">
                  <div className="flex items-center justify-between gap-4 shrink-0 pb-2 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="font-heading-en text-sm font-bold text-[#F8F6F1]">
                        {activeVideo.label}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#DDBB82]">
                        {partIndicator}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#C59B5F]">
                      {activeVideo.format} · {activeVideo.duration}
                    </span>
                  </div>

                  <div className="flex-1 min-h-0 w-full flex items-center justify-center rounded-lg overflow-hidden bg-[#040B16] my-2">
                    {!failedVideos[activeVideo.id] ? (
                      <div
                        style={{
                          aspectRatio: `${activeVideo.width} / ${activeVideo.height}`,
                        }}
                        className="relative h-full max-w-full max-h-full rounded-lg overflow-hidden border border-white/10 bg-black flex items-center justify-center"
                      >
                        <video
                          key={activeVideo.id}
                          src={activeVideo.src}
                          controls
                          playsInline
                          preload="auto"
                          aria-label={`${activeData.platform} ${activeVideo.label}`}
                          onError={() =>
                            setFailedVideos((prev) => ({
                              ...prev,
                              [activeVideo.id]: true,
                            }))
                          }
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-300 p-6 text-center space-y-2">
                        <VideoIcon className="w-7 h-7 text-[#C59B5F]" />
                        <div className="font-heading-en text-xs font-semibold text-[#F8F6F1]">
                          {activeVideo.label} — Playback Not Supported in Current Browser
                        </div>
                        <a
                          href={activeVideo.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-[#C59B5F]/60 text-xs font-heading-en text-[#DDBB82] hover:text-white"
                        >
                          <span>Open Original Video File</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0">
                    <span className="font-heading-en text-slate-400">
                      {activeData.pageName} · {activeVideo.label}
                    </span>
                    <span dir="rtl" className="text-right">
                      استخدم عناصر التحكم لتشغيل الفيديو أو إيقافه مؤقتاً أو العرض بملء الشاشة.
                    </span>
                  </div>
                </div>
              ) : (
                /* Screenshot Evidence Grid: 3 larger cards (3-post parts) or 2x2 grid (4-post part) */
                <div
                  className={
                    visibleScreenshots.length === 4
                      ? 'grid grid-cols-2 grid-rows-2 gap-3 flex-1 min-h-0'
                      : 'grid grid-cols-3 gap-4 flex-1 min-h-0'
                  }
                >
                  {visibleScreenshots.map((shot, idx) => {
                    const globalIdx = partRange[0] + idx;
                    return (
                      <motion.button
                        key={shot.id}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.24 + idx * 0.04,
                          ease: EASE,
                        }}
                        onClick={() => setLightboxIdx(globalIdx)}
                        className="group bg-[#061326] border border-white/12 hover:border-[#C59B5F] rounded-xl p-2 flex flex-col justify-between overflow-hidden transition-colors cursor-pointer text-left min-h-0"
                      >
                        <div className="relative w-full flex-1 min-h-0 rounded-lg overflow-hidden bg-[#040B16] flex items-center justify-center">
                          {!failedImages[shot.id] ? (
                            <img
                              src={shot.src}
                              alt={`Al Mezan ${activeData.platform} post: ${shot.title}`}
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed(shot.id)}
                              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center text-slate-400 p-2 text-center">
                              <ImageIcon className="w-5 h-5 mb-1 text-[#C59B5F]" />
                              <span className="text-[10px]">{shot.title}</span>
                            </div>
                          )}
                          <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-md bg-[#061326]/80 border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3 h-3 text-[#DDBB82]" />
                          </div>
                        </div>

                        <div className="pt-2 px-1 w-full shrink-0">
                          <div
                            dir="rtl"
                            className="text-[11px] font-medium text-[#F8F6F1] truncate text-right"
                          >
                            {shot.title}
                          </div>
                          <div className="font-mono-tabular text-[10px] text-[#C59B5F] mt-0.5">
                            {shot.date}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0">
                <span dir="rtl" className="text-right">
                  {isVideoPlatform
                    ? `فيديو واحد مخصص لكل شريحة بالحجم الكامل مع الحفاظ على نسبة العرض الأصلية (${activeVideo.height > activeVideo.width ? '9:16' : '16:9'}).`
                    : 'اضغط على أي منشور لعرض لقطة الشاشة الكاملة بحجم أوضح.'}
                </span>
                <span className="font-heading-en text-slate-400">
                  {isVideoPlatform
                    ? `Actual Uploaded Video · Original ${activeVideo.height > activeVideo.width ? '9:16' : '16:9'} Aspect Ratio`
                    : 'Actual Page Screenshots · No Fabricated Metrics'}
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* Lightbox Preview for Full Uncropped Screenshot Inspection */}
        <AnimatePresence>
          {lightboxIdx !== null && screenshots[lightboxIdx] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 z-40 bg-[#040B16]/92 backdrop-blur-sm rounded-xl flex flex-col justify-between p-5"
            >
              <div
                dir="ltr"
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <div className="flex items-center gap-3">
                  <PlatformBrandIcon id={currentDetailPlatform} size="sm" />
                  <div>
                    <div
                      dir="rtl"
                      className="text-sm font-bold text-[#F8F6F1] text-right"
                    >
                      {screenshots[lightboxIdx].title}
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
                      {activeData.pageName} · {screenshots[lightboxIdx].date} ·{' '}
                      {lightboxIdx + 1} / {screenshots.length}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2241] border border-white/20 text-xs font-heading-en text-white hover:border-[#C59B5F] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>

              <div className="flex-1 min-h-0 flex items-center justify-center gap-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="p-2.5 rounded-xl bg-[#0B2241] border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="h-full max-w-3xl flex items-center justify-center bg-[#061326] border border-white/15 rounded-xl p-2 overflow-hidden">
                  <img
                    src={screenshots[lightboxIdx].src}
                    alt={`Al Mezan ${activeData.platform} post: ${screenshots[lightboxIdx].title}`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % screenshots.length)
                  }
                  aria-label="Next screenshot"
                  className="p-2.5 rounded-xl bg-[#0B2241] border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
};
