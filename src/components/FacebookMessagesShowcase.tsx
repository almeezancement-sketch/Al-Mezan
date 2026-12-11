import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  ShieldCheck,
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

export interface PrivacyMaskRect {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: 'light' | 'blue';
}

interface RedactedConversationImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  masks: readonly PrivacyMaskRect[];
  failed: boolean;
  onError: () => void;
  fallbackTitle: string;
  zoomable?: boolean;
}

const RedactedConversationImage: React.FC<RedactedConversationImageProps> = ({
  src,
  alt,
  width,
  height,
  masks,
  failed,
  onError,
  fallbackTitle,
  zoomable = false,
}) => {
  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center text-slate-400 p-2 text-center">
        <ImageIcon className="w-5 h-5 mb-1 text-[#C59B5F]" />
        <span className="text-[10px]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div
      style={{ aspectRatio: `${width} / ${height}` }}
      className={`relative max-w-full max-h-full overflow-hidden rounded-md ${
        zoomable ? 'transition-transform duration-300 group-hover:scale-[1.02]' : ''
      }`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={onError}
        className="block w-full h-full object-contain"
      />
      {masks.map((m, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          style={{
            left: `${m.x}%`,
            top: `${m.y}%`,
            width: `${m.w}%`,
            height: `${m.h}%`,
          }}
          className={`pointer-events-none absolute rounded-sm backdrop-blur-md ${
            m.tone === 'blue'
              ? 'bg-[#0C6CF2]/80'
              : 'bg-slate-200/80 border border-slate-300/60'
          }`}
        />
      ))}
    </div>
  );
};

interface FacebookMessagesShowcaseProps {
  part: 1 | 2 | 3;
  onBackToOverview?: () => void;
  onPrevPart?: () => void;
  onNextPart?: () => void;
}

export const FacebookMessagesShowcase: React.FC<
  FacebookMessagesShowcaseProps
> = ({ part, onBackToOverview, onPrevPart, onNextPart }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setLightboxIdx(null);
  }, [part]);

  const { platforms, facebook } = PRESENTATION_CONTENT.socialMediaShowcase;
  const { conversations, categoriesSummary } =
    PRESENTATION_CONTENT.facebookMessagesShowcase;
  const secondaryPlatforms = platforms.filter((p) => p.id !== 'facebook');

  const partRange =
    part === 1
      ? ([0, 3] as const)
      : part === 2
        ? ([3, 6] as const)
        : ([6, 9] as const);
  const visibleConversations = conversations.slice(partRange[0], partRange[1]);
  const partIndicator = `0${part}/03`;

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between relative">
      <div dir="ltr" className="flex-1 min-h-0 flex items-stretch gap-5">
        {/* Fixed Left Side Panel preserving exact Facebook Showcase geometry */}
        <div className="w-[252px] shrink-0 bg-[#0B2241]/95 border border-[#C59B5F]/45 rounded-2xl p-5 flex flex-col justify-between shadow-2xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <PlatformBrandIcon id="facebook" size="lg" />
              <span className="font-mono-tabular text-xs font-semibold text-[#C59B5F]">
                01 / 04
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="space-y-2.5"
            >
              <div>
                <div className="font-heading-en text-[10px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                  Platform · Inbox Evidence
                </div>
                <h3 className="font-display-en text-2xl font-bold text-[#F8F6F1]">
                  {facebook.platform}
                </h3>
                <div
                  dir="rtl"
                  className="text-xs font-medium text-slate-300 text-right mt-0.5"
                >
                  {facebook.pageName}
                </div>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold mb-1">
                  Observed Inquiry Types
                </div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {categoriesSummary.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-0.5 rounded-md bg-[#061326] border border-[#C59B5F]/35 font-heading-en text-[10px] font-semibold text-[#DDBB82]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <p
                  dir="rtl"
                  className="text-[11px] text-slate-300 leading-relaxed text-right mt-2"
                >
                  استفسارات فعلية عبر رسائل الصفحة حول الأسعار والمواصفات والموقع والتواصل التجاري.
                </p>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <div className="font-heading-en text-[10px] uppercase tracking-[0.18em] text-[#C59B5F] font-semibold mb-1">
                  Official Page
                </div>
                <a
                  href={facebook.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 text-[11px] font-heading-en text-[#DDBB82] hover:text-white underline underline-offset-2 break-all transition-colors line-clamp-2"
                >
                  <span>{facebook.pageUrl}</span>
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
                  <div key={sec.id} title={sec.name}>
                    <PlatformBrandIcon id={sec.id} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToOverview}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-xs font-heading-en font-semibold text-slate-200 hover:border-[#C59B5F] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          </div>
        </div>

        {/* Right Area: 3-Card Conversation Evidence Gallery */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.48, delay: 0.1, ease: EASE }}
          className="flex-1 min-w-0 bg-[#0B2241]/78 border border-white/12 rounded-2xl p-4 flex flex-col justify-between"
        >
          {/* Gallery Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3 shrink-0">
            <div>
              <div className="font-heading-en text-[10.5px] uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
                Messages &amp; Customer Inquiries Gallery
              </div>
              <div
                dir="rtl"
                className="text-xs text-slate-200 font-medium text-right mt-0.5"
              >
                محادثات عملاء فعلية عبر صفحة{' '}
                <span className="ltr-inline font-semibold text-[#DDBB82]">
                  {facebook.pageName}
                </span>{' '}
                مع حماية الهوية والبيانات الشخصية
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrevPart}
                  disabled={!onPrevPart}
                  aria-label="Previous Facebook messages slide"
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
                  aria-label="Next Facebook messages slide"
                  title="Next Part"
                  className="p-1.5 rounded-lg border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="font-mono-tabular text-[11px] text-[#DDBB82]">
                {conversations.length} Conversations
              </span>
              <a
                href={facebook.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2] text-white font-heading-en font-semibold text-[11px] hover:bg-[#166FE5] transition-colors whitespace-nowrap"
              >
                <span>Visit Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Balanced 3-Column Evidence Grid */}
          <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
            {visibleConversations.map((conv, idx) => {
              const globalIdx = partRange[0] + idx;
              return (
                <motion.button
                  key={conv.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.14 + idx * 0.05,
                    ease: EASE,
                  }}
                  onClick={() => setLightboxIdx(globalIdx)}
                  className="group bg-[#061326] border border-white/12 hover:border-[#C59B5F] rounded-xl p-2.5 flex flex-col justify-between overflow-hidden transition-colors cursor-pointer text-left min-h-0"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 shrink-0 w-full">
                    <span className="px-2 py-0.5 rounded-md bg-[#0B2241] border border-[#C59B5F]/40 font-heading-en text-[10px] font-semibold text-[#DDBB82] truncate">
                      {conv.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-[10px] text-slate-400 shrink-0">
                      <ShieldCheck className="w-3 h-3 text-[#C59B5F]" />
                      <span>#{String(globalIdx + 1).padStart(2, '0')}</span>
                    </span>
                  </div>

                  <div className="relative w-full flex-1 min-h-0 rounded-lg overflow-hidden bg-[#040B16] flex items-center justify-center p-1">
                    <RedactedConversationImage
                      src={conv.src}
                      alt={`Al Mezan Facebook customer inquiry #${globalIdx + 1}: ${conv.category}`}
                      width={conv.width}
                      height={conv.height}
                      masks={conv.masks}
                      failed={Boolean(failedImages[conv.id])}
                      onError={() => markImageFailed(conv.id)}
                      fallbackTitle={conv.summaryAr}
                      zoomable
                    />
                    <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-md bg-[#061326]/85 border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3 text-[#DDBB82]" />
                    </div>
                  </div>

                  <div className="pt-2 px-0.5 w-full shrink-0">
                    <div
                      dir="rtl"
                      className="text-[11px] font-medium text-[#F8F6F1] truncate text-right"
                    >
                      {conv.summaryAr}
                    </div>
                    <div className="flex items-center justify-between font-mono-tabular text-[10px] text-[#C59B5F] mt-0.5">
                      <span>{conv.timestamp}</span>
                      <span className="text-slate-400 font-heading-en">
                        Click to enlarge
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-white/10 text-[10.5px] text-slate-300 shrink-0">
            <span dir="rtl" className="text-right">
              اضغط على أي محادثة لعرض النص بوضوح كامل · تم طمس الأسماء والصور الشخصية حفاظاً على الخصوصية.
            </span>
            <span className="font-heading-en text-slate-400">
              Verified Customer Inquiries · Protected Identity
            </span>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Preview for Full Uncropped Redacted Screenshot Inspection */}
      <AnimatePresence>
        {lightboxIdx !== null && (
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
              <div className="flex items-center gap-3">
                <PlatformBrandIcon id="facebook" size="sm" />
                <div>
                  <div
                    dir="rtl"
                    className="text-sm font-bold text-[#F8F6F1] text-right"
                  >
                    {conversations[lightboxIdx].summaryAr}
                  </div>
                  <div className="font-mono-tabular text-[11px] text-[#C59B5F]">
                    {conversations[lightboxIdx].category} ·{' '}
                    {conversations[lightboxIdx].timestamp} · {lightboxIdx + 1} /{' '}
                    {conversations.length}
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
                    (lightboxIdx - 1 + conversations.length) %
                      conversations.length
                  )
                }
                aria-label="Previous customer conversation"
                className="p-2.5 rounded-xl bg-[#0B2241] border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="h-full max-w-4xl flex items-center justify-center bg-[#061326] border border-white/15 rounded-xl p-3 overflow-hidden">
                <RedactedConversationImage
                  src={conversations[lightboxIdx].src}
                  alt={`Al Mezan customer conversation #${lightboxIdx + 1}`}
                  width={conversations[lightboxIdx].width}
                  height={conversations[lightboxIdx].height}
                  masks={conversations[lightboxIdx].masks}
                  failed={Boolean(failedImages[conversations[lightboxIdx].id])}
                  onError={() => markImageFailed(conversations[lightboxIdx].id)}
                  fallbackTitle={conversations[lightboxIdx].summaryAr}
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % conversations.length)
                }
                aria-label="Next customer conversation"
                className="p-2.5 rounded-xl bg-[#0B2241] border border-white/15 text-slate-200 hover:border-[#C59B5F] hover:text-white cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
