import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { SlideDefinition } from '../data/presentationData';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
export const SLIDES_SCOPES = ['https://www.googleapis.com/auth/presentations'];
SLIDES_SCOPES.forEach((scope) => provider.addScope(scope));

let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initGoogleSlidesAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const signInWithGoogleForSlides = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('لم يتم استلام رمز الوصول الخاص بـ Google Slides.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getSlidesAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const signOutGoogleSlides = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

export interface ExportedPresentationResult {
  presentationId: string;
  title: string;
  url: string;
  slideCount: number;
}

export interface RemotePresentationInfo {
  presentationId: string;
  title: string;
  slideCount: number;
  slideTitles: string[];
  url: string;
}

export function extractPresentationId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/\/presentation\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) return match[1];
  return trimmed;
}

function buildSlideRequests(
  slides: SlideDefinition[],
  startIndexOffset = 0,
  deleteFirstBlankId?: string
): Record<string, unknown>[] {
  const requests: Record<string, unknown>[] = [];
  const totalCount = String(slides.length).padStart(2, '0');
  const NAVY = { red: 0.043, green: 0.133, blue: 0.255 }; // #0B2241
  const GOLD = { red: 0.773, green: 0.608, blue: 0.373 }; // #C59B5F
  const ALABASTER = { red: 0.957, green: 0.945, blue: 0.918 }; // #F4F1EA
  const OFF_WHITE = { red: 0.973, green: 0.965, blue: 0.945 }; // #F8F6F1
  const MUTED_LIGHT = { red: 0.78, green: 0.81, blue: 0.86 };
  const DARK_SLATE = { red: 0.18, green: 0.23, blue: 0.31 };

  slides.forEach((slide, idx) => {
    const slideId = `mezan_slide_${Date.now()}_${idx}`;
    const kickerId = `${slideId}_kicker`;
    const titleId = `${slideId}_title`;
    const subId = `${slideId}_sub`;
    const bodyId = `${slideId}_body`;
    const accentBarId = `${slideId}_bar`;
    const numberId = `${slideId}_num`;

    const isDark =
      slide.theme === 'dark' ||
      slide.theme === 'photo-dark' ||
      slide.theme === 'split';
    const bgColor = isDark ? NAVY : ALABASTER;
    const primaryTextColor = isDark ? OFF_WHITE : NAVY;
    const secondaryTextColor = isDark ? MUTED_LIGHT : DARK_SLATE;

    requests.push({
      createSlide: {
        objectId: slideId,
        insertionIndex: startIndexOffset + idx,
        slideLayoutReference: { predefinedLayout: 'BLANK' },
      },
    });

    requests.push({
      updatePageProperties: {
        objectId: slideId,
        pageProperties: {
          pageBackgroundFill: {
            solidFill: { color: { rgbColor: bgColor } },
          },
        },
        fields: 'pageBackgroundFill.solidFill.color',
      },
    });

    // Gold horizontal architectural rule under English LTR title header
    requests.push({
      createShape: {
        objectId: accentBarId,
        shapeType: 'RECTANGLE',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 140, unit: 'PT' },
            height: { magnitude: 2.5, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 48,
            translateY: 64,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      updateShapeProperties: {
        objectId: accentBarId,
        shapeProperties: {
          shapeBackgroundFill: { solidFill: { color: { rgbColor: GOLD } } },
          outline: { propertyState: 'NOT_RENDERED' },
        },
        fields: 'shapeBackgroundFill.solidFill.color,outline',
      },
    });

    // Slide Number top-right
    requests.push({
      createShape: {
        objectId: numberId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 90, unit: 'PT' },
            height: { magnitude: 24, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 590,
            translateY: 42,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: numberId,
        text: `${slide.number} / ${totalCount}`,
        insertionIndex: 0,
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: numberId,
        style: {
          foregroundColor: { opaqueColor: { rgbColor: GOLD } },
          fontSize: { magnitude: 11, unit: 'PT' },
          fontFamily: 'Courier New',
          bold: true,
        },
        textRange: { type: 'ALL' },
        fields: 'foregroundColor,fontSize,fontFamily,bold',
      },
    });

    // English Kicker (LTR)
    requests.push({
      createShape: {
        objectId: kickerId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 480, unit: 'PT' },
            height: { magnitude: 22, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 48,
            translateY: 38,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: kickerId,
        text: slide.kicker.toUpperCase(),
        insertionIndex: 0,
      },
    });
    requests.push({
      updateParagraphStyle: {
        objectId: kickerId,
        style: { direction: 'LEFT_TO_RIGHT', alignment: 'START' },
        textRange: { type: 'ALL' },
        fields: 'direction,alignment',
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: kickerId,
        style: {
          foregroundColor: { opaqueColor: { rgbColor: GOLD } },
          fontSize: { magnitude: 10, unit: 'PT' },
          bold: true,
        },
        textRange: { type: 'ALL' },
        fields: 'foregroundColor,fontSize,bold',
      },
    });

    // English Main Title (LTR)
    requests.push({
      createShape: {
        objectId: titleId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 620, unit: 'PT' },
            height: { magnitude: 46, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 48,
            translateY: 74,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: titleId,
        text: slide.title,
        insertionIndex: 0,
      },
    });
    requests.push({
      updateParagraphStyle: {
        objectId: titleId,
        style: { direction: 'LEFT_TO_RIGHT', alignment: 'START' },
        textRange: { type: 'ALL' },
        fields: 'direction,alignment',
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: titleId,
        style: {
          foregroundColor: { opaqueColor: { rgbColor: primaryTextColor } },
          fontSize: { magnitude: 24, unit: 'PT' },
          bold: true,
        },
        textRange: { type: 'ALL' },
        fields: 'foregroundColor,fontSize,bold',
      },
    });

    // Arabic Subtitle (RTL)
    requests.push({
      createShape: {
        objectId: subId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 624, unit: 'PT' },
            height: { magnitude: 30, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 48,
            translateY: 122,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: subId,
        text: slide.subtitle,
        insertionIndex: 0,
      },
    });
    requests.push({
      updateParagraphStyle: {
        objectId: subId,
        style: {
          direction: /[\u0600-\u06FF]/.test(slide.subtitle)
            ? 'RIGHT_TO_LEFT'
            : 'LEFT_TO_RIGHT',
          alignment: 'START',
        },
        textRange: { type: 'ALL' },
        fields: 'direction,alignment',
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: subId,
        style: {
          foregroundColor: { opaqueColor: { rgbColor: GOLD } },
          fontSize: { magnitude: 12, unit: 'PT' },
        },
        textRange: { type: 'ALL' },
        fields: 'foregroundColor,fontSize',
      },
    });

    // Arabic Explanations + English Technical Terms (RTL)
    const bodyText = slide.summaryPoints.map((pt) => `• ${pt}`).join('\n');
    requests.push({
      createShape: {
        objectId: bodyId,
        shapeType: 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: 624, unit: 'PT' },
            height: { magnitude: 230, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: 48,
            translateY: 158,
            unit: 'PT',
          },
        },
      },
    });
    requests.push({
      insertText: {
        objectId: bodyId,
        text: bodyText,
        insertionIndex: 0,
      },
    });
    requests.push({
      updateParagraphStyle: {
        objectId: bodyId,
        style: { direction: 'RIGHT_TO_LEFT', alignment: 'START' },
        textRange: { type: 'ALL' },
        fields: 'direction,alignment',
      },
    });
    requests.push({
      updateTextStyle: {
        objectId: bodyId,
        style: {
          foregroundColor: { opaqueColor: { rgbColor: secondaryTextColor } },
          fontSize: {
            magnitude: slide.summaryPoints.length > 5 ? 9.5 : 11,
            unit: 'PT',
          },
        },
        textRange: { type: 'ALL' },
        fields: 'foregroundColor,fontSize',
      },
    });
  });

  if (deleteFirstBlankId) {
    requests.push({
      deleteObject: { objectId: deleteFirstBlankId },
    });
  }

  return requests;
}

export async function createAndPopulateGoogleSlides(
  accessToken: string,
  slides: SlideDefinition[]
): Promise<ExportedPresentationResult> {
  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: `Al Mezan Cement — Corporate & Marketing Strategy (${slides.length} Slides)`,
    }),
  });

  if (!createRes.ok) {
    const errData = await createRes.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `تعذر إنشاء العرض التقديمي (${createRes.status})`
    );
  }

  const created = await createRes.json();
  const presentationId: string = created.presentationId;
  const initialBlankSlideId: string | undefined = created.slides?.[0]?.objectId;

  const requests = buildSlideRequests(slides, 0, initialBlankSlideId);

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errData = await batchRes.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `تعذر تعبئة الشرائح (${batchRes.status})`
    );
  }

  return {
    presentationId,
    title:
      created.title ||
      `Al Mezan Cement — Corporate & Marketing Strategy (${slides.length} Slides)`,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: slides.length,
  };
}

export async function fetchGoogleSlidesPresentation(
  accessToken: string,
  rawIdOrUrl: string
): Promise<RemotePresentationInfo> {
  const presentationId = extractPresentationId(rawIdOrUrl);
  if (!presentationId) {
    throw new Error('يرجى إدخال رابط Google Slides أو معرف العرض بشكل صحيح.');
  }

  const res = await fetch(
    `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `تعذر فتح العرض التقديمي (${res.status})`
    );
  }

  const data = await res.json();
  const remoteSlides: Array<{ pageElements?: Array<{ shape?: { text?: { textElements?: Array<{ textRun?: { content?: string } }> } } }> }> =
    data.slides || [];

  const slideTitles = remoteSlides.map((s, index) => {
    for (const el of s.pageElements || []) {
      const textRuns = el.shape?.text?.textElements || [];
      const combined = textRuns
        .map((tr) => tr.textRun?.content || '')
        .join('')
        .trim();
      if (combined) {
        return combined.split('\n')[0].slice(0, 64);
      }
    }
    return `Slide ${index + 1}`;
  });

  return {
    presentationId,
    title: data.title || 'Untitled Presentation',
    slideCount: remoteSlides.length,
    slideTitles,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
  };
}

export async function appendSlidesToExistingPresentation(
  accessToken: string,
  presentationId: string,
  existingSlideCount: number,
  slides: SlideDefinition[]
): Promise<ExportedPresentationResult> {
  const requests = buildSlideRequests(slides, existingSlideCount);

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errData = await batchRes.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `تعذر إضافة الشرائح (${batchRes.status})`
    );
  }

  return {
    presentationId,
    title: 'Updated Google Slides Presentation',
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: existingSlideCount + slides.length,
  };
}
