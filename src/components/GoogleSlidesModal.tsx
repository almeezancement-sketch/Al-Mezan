import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileText,
  Loader2,
  LogOut,
  PlusSquare,
  Search,
  X,
} from 'lucide-react';
import { SLIDES } from '../data/presentationData';
import {
  appendSlidesToExistingPresentation,
  createAndPopulateGoogleSlides,
  ExportedPresentationResult,
  fetchGoogleSlidesPresentation,
  getSlidesAccessToken,
  initGoogleSlidesAuth,
  RemotePresentationInfo,
  signInWithGoogleForSlides,
  signOutGoogleSlides,
} from '../lib/googleSlidesAuth';

interface GoogleSlidesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleSlidesModal: React.FC<GoogleSlidesModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] =
    useState<ExportedPresentationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [existingIdInput, setExistingIdInput] = useState('');
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);
  const [remoteInfo, setRemoteInfo] = useState<RemotePresentationInfo | null>(
    null
  );
  const [showAppendConfirm, setShowAppendConfirm] = useState(false);
  const [isAppending, setIsAppending] = useState(false);

  useEffect(() => {
    const unsubscribe = initGoogleSlidesAuth(
      (authedUser, token) => {
        setUser(authedUser);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  if (!isOpen) return null;

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const res = await signInWithGoogleForSlides();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
        setNeedsAuth(false);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'تم إلغاء تسجيل الدخول أو تعذر الاتصال بحساب Google.';
      setErrorMessage(msg);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOutGoogleSlides();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setExportResult(null);
    setRemoteInfo(null);
    setShowAppendConfirm(false);
  };

  const handleCreateDeck = async () => {
    setErrorMessage(null);
    setExportResult(null);
    const token = accessToken || (await getSlidesAccessToken());
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setIsExporting(true);
    try {
      const result = await createAndPopulateGoogleSlides(token, SLIDES);
      setExportResult(result);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'تعذر إنشاء العرض التقديمي في Google Slides.';
      setErrorMessage(msg);
    } finally {
      setIsExporting(false);
    }
  };

  const handleInspectExisting = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setRemoteInfo(null);
    setShowAppendConfirm(false);

    const token = accessToken || (await getSlidesAccessToken());
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setIsLoadingRemote(true);
    try {
      const info = await fetchGoogleSlidesPresentation(token, existingIdInput);
      setRemoteInfo(info);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'تعذر تحميل العرض التقديمي المطلوب.';
      setErrorMessage(msg);
    } finally {
      setIsLoadingRemote(false);
    }
  };

  const handleConfirmedAppend = async () => {
    if (!remoteInfo) return;
    const token = accessToken || (await getSlidesAccessToken());
    if (!token) {
      setNeedsAuth(true);
      return;
    }

    setIsAppending(true);
    setErrorMessage(null);
    try {
      const result = await appendSlidesToExistingPresentation(
        token,
        remoteInfo.presentationId,
        remoteInfo.slideCount,
        SLIDES
      );
      setShowAppendConfirm(false);
      setExportResult({
        ...result,
        title: remoteInfo.title,
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'تعذر إضافة الشرائح إلى العرض الحالي.';
      setErrorMessage(msg);
    } finally {
      setIsAppending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Google Slides Integration"
    >
      <div className="bg-[#0B2241] border border-[#C59B5F]/40 rounded-2xl max-w-2xl w-full p-6 text-[#F8F6F1] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div
          dir="ltr"
          className="flex items-start justify-between border-b border-white/10 pb-4"
        >
          <div>
            <div className="font-heading-en text-xs uppercase tracking-[0.2em] text-[#C59B5F] font-semibold">
              Google Workspace Integration
            </div>
            <h3 className="font-display-en text-2xl font-bold mt-1">
              Google Slides Export &amp; Sync ({SLIDES.length} Slides)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Slides dialog"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMessage && (
          <div
            dir="rtl"
            className="bg-red-500/15 border border-red-400/40 rounded-xl p-3.5 text-xs text-red-100 flex items-start gap-2.5"
          >
            <AlertTriangle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {needsAuth ? (
          <div className="bg-[#07162B] border border-white/10 rounded-xl p-6 text-center space-y-4">
            <p
              dir="rtl"
              className="text-sm text-slate-200 max-w-md mx-auto leading-relaxed"
            >
              سجّل الدخول عبر <span className="ltr-inline">Google</span> لتصدير جميع شرائح أسمنت الميزان الـ {SLIDES.length} مباشرة إلى عرض تقديمي جديد في <span className="ltr-inline">Google Slides</span> أو تحديث عرض حالي.
            </p>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button"
              >
                <div className="gsi-material-button-state" />
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">
                    {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                  </span>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Signed-in User Bar */}
            <div className="flex items-center justify-between bg-[#07162B] border border-white/10 rounded-xl px-4 py-3 text-xs">
              <div>
                <span className="text-slate-400">الحساب المتصل: </span>
                <span className="font-medium text-[#DDBB82] ltr-inline">
                  {user?.email || user?.displayName || 'Google Account'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>تسجيل الخروج</span>
              </button>
            </div>

            {/* Action 1: Create New 12-Slide Presentation */}
            <div className="bg-[#07162B]/80 border border-[#C59B5F]/30 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4
                    dir="ltr"
                    className="font-heading-en font-bold text-sm text-[#F8F6F1] text-left"
                  >
                    Create New Google Slides Deck ({SLIDES.length} Slides)
                  </h4>
                  <p
                    dir="rtl"
                    className="text-xs text-slate-300 mt-1 leading-relaxed text-right"
                  >
                    ينشئ عرضًا تقديميًا جديدًا من {SLIDES.length} شريحة بعناوين إنجليزية وشرح عربي مع الحفاظ على ألوان أسمنت الميزان.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCreateDeck}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-xs hover:bg-[#DDBB82] transition-colors disabled:opacity-60 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {isExporting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <PlusSquare className="w-4 h-4" />
                  )}
                  <span>{isExporting ? 'Exporting...' : `Export ${SLIDES.length} Slides`}</span>
                </button>
              </div>
            </div>

            {exportResult && (
              <div className="bg-emerald-500/15 border border-emerald-400/40 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 text-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-emerald-200">
                      العرض جاهز في <span className="ltr-inline">Google Slides</span> (
                      <span className="font-mono-tabular">{exportResult.slideCount}</span> شريحة)
                    </div>
                    <div className="text-slate-200 mt-0.5 ltr-inline">
                      {exportResult.title}
                    </div>
                  </div>
                </div>
                <a
                  href={exportResult.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-400 text-[#07162B] font-heading-en font-semibold text-xs hover:bg-emerald-300 transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>Open in Slides</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Action 2: Inspect or Append to an Existing Google Slides Deck */}
            <div className="bg-[#07162B]/60 border border-white/10 rounded-xl p-5 space-y-3">
              <div>
                <h4
                  dir="ltr"
                  className="font-heading-en font-bold text-sm text-[#F8F6F1] text-left"
                >
                  Inspect or Append to Existing Deck
                </h4>
                <p
                  dir="rtl"
                  className="text-xs text-slate-400 mt-0.5 text-right"
                >
                  أدخل رابط العرض في <span className="ltr-inline">Google Slides</span> أو معرف العرض لاستعراضه أو إلحاق الشرائح الـ {SLIDES.length} به.
                </p>
              </div>

              <form onSubmit={handleInspectExisting} className="flex gap-2">
                <input
                  type="text"
                  dir="ltr"
                  value={existingIdInput}
                  onChange={(e) => setExistingIdInput(e.target.value)}
                  placeholder="https://docs.google.com/presentation/d/... or ID"
                  className="flex-1 bg-[#0B2241] border border-white/15 rounded-lg px-3.5 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C59B5F]"
                />
                <button
                  type="submit"
                  disabled={isLoadingRemote || !existingIdInput.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C59B5F]/50 text-[#DDBB82] hover:bg-[#C59B5F]/10 font-heading-en text-xs font-medium disabled:opacity-50 cursor-pointer whitespace-nowrap"
                >
                  {isLoadingRemote ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Search className="w-3.5 h-3.5" />
                  )}
                  <span>Load Deck</span>
                </button>
              </form>

              {remoteInfo && (
                <div className="bg-[#0B2241] border border-white/15 rounded-xl p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm text-white">
                        {remoteInfo.title}
                      </div>
                      <div className="text-slate-400 mt-0.5">
                        عدد الشرائح الحالية:{' '}
                        <span className="font-mono-tabular">{remoteInfo.slideCount}</span>
                      </div>
                    </div>
                    <a
                      href={remoteInfo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#DDBB82] hover:underline inline-flex items-center gap-1 font-heading-en"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {remoteInfo.slideTitles.length > 0 && (
                    <div className="max-h-28 overflow-y-auto space-y-1 border-t border-white/10 pt-2">
                      {remoteInfo.slideTitles.slice(0, 8).map((st, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-[11px] text-slate-300"
                        >
                          <FileText className="w-3 h-3 text-[#C59B5F] shrink-0" />
                          <span className="font-mono-tabular text-slate-400">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{st}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {!showAppendConfirm ? (
                    <button
                      type="button"
                      onClick={() => setShowAppendConfirm(true)}
                      className="w-full py-2 px-3 rounded-lg bg-[#C59B5F]/20 border border-[#C59B5F]/60 text-[#DDBB82] hover:bg-[#C59B5F]/30 font-heading-en font-medium cursor-pointer"
                    >
                      Append {SLIDES.length} Al Mezan Slides to This Deck
                    </button>
                  ) : (
                    <div className="bg-amber-500/10 border border-amber-400/50 rounded-lg p-3 space-y-2.5">
                      <div
                        dir="ltr"
                        className="font-heading-en font-semibold text-amber-200 text-left"
                      >
                        Confirm Presentation Update
                      </div>
                      <p
                        dir="rtl"
                        className="text-[11px] text-slate-200 leading-relaxed text-right"
                      >
                        أنت على وشك إضافة {SLIDES.length} شريحة جديدة إلى «{remoteInfo.title}» (يحتوي حاليًا على {remoteInfo.slideCount} شريحة). ستبقى الشرائح الحالية كما هي وستُضاف الشرائح الجديدة في نهايته.
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleConfirmedAppend}
                          disabled={isAppending}
                          className="px-3.5 py-1.5 rounded bg-[#C59B5F] text-[#07162B] font-heading-en font-semibold text-xs hover:bg-[#DDBB82] disabled:opacity-60 cursor-pointer"
                        >
                          {isAppending ? 'Appending...' : 'Confirm & Append'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAppendConfirm(false)}
                          className="px-3.5 py-1.5 rounded border border-white/20 text-slate-200 font-heading-en text-xs hover:bg-white/5 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
