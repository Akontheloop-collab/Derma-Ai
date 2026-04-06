export type ScanAngle = "front" | "left" | "right";

export type PhotoSignal = {
  angle: ScanAngle;
  width: number;
  height: number;
  brightness: number;
  contrast: number;
  warmth: number;
  sharpness: number;
  balance: number;
};

export type ScanMetric = {
  label: string;
  value: string;
  score: number;
  confidence: number;
};

export type RoutineStep = {
  step: string;
  detail: string;
};

export type IngredientRecommendation = {
  name: string;
  tag: string;
  detail: string;
};

export type ScanHighlight = {
  label: string;
  detail: string;
  severity: "low" | "moderate" | "elevated";
  confidence: number;
  top: string;
  left: string;
};

export type ScanDiagnostics = {
  poseCompleteness: number;
  lightingQuality: number;
  reconstructionConfidence: number;
  scanDepth: number;
};

export type AnalysisConfidence = {
  overall: number;
  tone: number;
  concerns: number;
  routine: number;
};

export type QualityInsight = {
  title: string;
  status: "strong" | "watch" | "improve";
  detail: string;
};

export type ScanSession = {
  id: string;
  capturedAt: string;
  processingMode: "server-photo-analysis" | "local-fallback";
  analysisVersion: string;
  images: Record<ScanAngle, string | null>;
  score: number;
  summary: string;
  toneProfile: string;
  toneDescription: string;
  scanMetrics: ScanMetric[];
  ingredients: IngredientRecommendation[];
  routine: {
    morning: RoutineStep[];
    night: RoutineStep[];
  };
  lifestyleTips: string[];
  highlights: ScanHighlight[];
  diagnostics: ScanDiagnostics;
  confidence: AnalysisConfidence;
  qualityInsights: QualityInsight[];
};

export type AnalyzePayload = {
  images: Record<ScanAngle, string | null>;
  signals: PhotoSignal[];
};

export const scanAngles: Array<{
  key: ScanAngle;
  label: string;
  instruction: string;
}> = [
  {
    key: "front",
    label: "Front Photo",
    instruction: "Use a clear, front-facing portrait with the full forehead, cheeks, and jawline visible.",
  },
  {
    key: "left",
    label: "Left Profile",
    instruction: "Turn slightly left so your cheek, jawline, and temple stay visible in the frame.",
  },
  {
    key: "right",
    label: "Right Profile",
    instruction: "Turn slightly right and keep your face evenly lit and fully visible.",
  },
];

export const SCAN_STORAGE_KEY = "dermaai-scan-session";
export const SCAN_HISTORY_KEY = "dermaai-scan-history";

function hashScanPayload(payload: Record<ScanAngle, string | null>) {
  const source = scanAngles.map((angle) => payload[angle.key] ?? "").join("|");
  let hash = 0;

  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) % 100000;
  }

  return hash;
}

function metricLabel(score: number, type: "positive" | "negative") {
  if (type === "negative") {
    if (score >= 68) return "Elevated";
    if (score >= 46) return "Moderate";
    return "Low";
  }

  if (score >= 72) return "Strong";
  if (score >= 54) return "Balanced";
  return "Recovering";
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function pseudoSignal(seed: number, angle: ScanAngle): PhotoSignal {
  const shift = angle === "front" ? 2 : angle === "left" ? 4 : 6;

  return {
    angle,
    width: 1024,
    height: 1365,
    brightness: clamp(46 + ((seed >> shift) % 26), 0, 100),
    contrast: clamp(42 + ((seed >> (shift + 1)) % 34), 0, 100),
    warmth: clamp(44 + ((seed >> (shift + 2)) % 22), 0, 100),
    sharpness: clamp(48 + ((seed >> (shift + 3)) % 30), 0, 100),
    balance: clamp(50 + ((seed >> (shift + 4)) % 24), 0, 100),
  };
}

export function generateScanSession(images: Record<ScanAngle, string | null>): ScanSession {
  const seed = hashScanPayload(images);
  const signals = scanAngles
    .filter((angle) => images[angle.key])
    .map((angle) => pseudoSignal(seed, angle.key));

  const frontSignal = signals.find((item) => item.angle === "front") ?? pseudoSignal(seed, "front");
  const sideCount = Number(Boolean(images.left)) + Number(Boolean(images.right));

  const acneScore = clamp(Math.round(frontSignal.contrast * 0.6 + frontSignal.warmth * 0.35), 24, 82);
  const pigmentationScore = clamp(Math.round((100 - frontSignal.balance) * 0.45 + frontSignal.warmth * 0.4), 18, 74);
  const darkCircleScore = clamp(Math.round((100 - frontSignal.brightness) * 0.55 + frontSignal.contrast * 0.2), 16, 72);
  const oilScore = clamp(Math.round(frontSignal.brightness * 0.38 + frontSignal.warmth * 0.2), 22, 76);
  const hydrationScore = clamp(Math.round((100 - oilScore) * 0.45 + frontSignal.balance * 0.35), 34, 84);
  const lightingQuality = clamp(Math.round((frontSignal.brightness + frontSignal.balance + frontSignal.contrast) / 3), 52, 96);
  const poseCompleteness = clamp(76 + sideCount * 10 + Math.round(frontSignal.balance * 0.12), 70, 99);
  const reconstructionConfidence = clamp(
    Math.round((frontSignal.sharpness * 0.38 + lightingQuality * 0.22 + poseCompleteness * 0.4)),
    68,
    97,
  );
  const scanDepth = clamp(Math.round(reconstructionConfidence * 0.72 + sideCount * 8), 58, 94);
  const score = clamp(
    Math.round(
      100 -
        acneScore * 0.18 -
        pigmentationScore * 0.15 -
        darkCircleScore * 0.12 -
        oilScore * 0.1 +
        hydrationScore * 0.22,
    ),
    58,
    92,
  );

  const toneProfile =
    frontSignal.warmth >= 58
      ? "Medium / warm beige"
      : frontSignal.balance >= 56
        ? "Light-medium / neutral olive"
        : "Light-medium / neutral warm";

  return {
    id: `scan-${Date.now()}`,
    capturedAt: new Date().toISOString(),
    processingMode: "local-fallback",
    analysisVersion: "fallback-v1",
    images,
    score,
    summary:
      acneScore > 54
        ? "Visible texture activity is concentrated through the lower cheek and jawline, while tone remains steadier across the forehead and outer face."
        : "Your skin reads relatively balanced overall, with mild texture variation through the cheek zone and some fatigue markers around the eye area.",
    toneProfile,
    toneDescription:
      toneProfile === "Light-medium / neutral olive"
        ? "Muted oat, olive-beige, and soft neutral finishes will usually sit most naturally against your undertone."
        : toneProfile === "Medium / warm beige"
          ? "Golden beige, muted sand, and low-contrast warm neutrals will generally complement your undertone best."
          : "Soft peach, neutral sand, and low-contrast beige tones will usually harmonize best with your undertone.",
    scanMetrics: [
      { label: "Acne Activity", value: metricLabel(acneScore, "negative"), score: acneScore, confidence: 74 },
      { label: "Pigmentation", value: metricLabel(pigmentationScore, "negative"), score: pigmentationScore, confidence: 72 },
      { label: "Dark Circles", value: metricLabel(darkCircleScore, "negative"), score: darkCircleScore, confidence: 69 },
      { label: "Hydration Reserve", value: metricLabel(hydrationScore, "positive"), score: hydrationScore, confidence: 75 },
      { label: "Oil Balance", value: metricLabel(oilScore, "negative"), score: oilScore, confidence: 71 },
    ],
    ingredients: [
      {
        name: acneScore > 56 ? "Azelaic Acid" : "Niacinamide",
        tag: "Texture focus",
        detail:
          acneScore > 56
            ? "Useful for congestion, redness, and post-breakout visibility."
            : "Supports calmer pores and improves overall oil balance.",
      },
      {
        name: oilScore > 60 ? "Niacinamide" : "Panthenol",
        tag: "Barrier support",
        detail:
          oilScore > 60
            ? "Helps regulate shine without making the routine harsh."
            : "Comfort-first support for hydration and irritation buffering.",
      },
      {
        name: darkCircleScore > 44 ? "Caffeine" : "Ceramides",
        tag: "Recovery",
        detail:
          darkCircleScore > 44
            ? "Helps with visible puffiness and under-eye fatigue."
            : "Strengthens moisture retention while actives do their work.",
      },
      {
        name: pigmentationScore > 42 ? "Tranexamic Acid" : "Vitamin C",
        tag: "Tone clarity",
        detail:
          pigmentationScore > 42
            ? "Useful for uneven pigment and lingering marks."
            : "Brightens tone gently and supports daily antioxidant protection.",
      },
    ],
    routine: {
      morning: [
        { step: "Gentle cleanser", detail: "Keep the cleanse light so the barrier stays stable." },
        {
          step: "Balancing serum",
          detail:
            oilScore > 60
              ? "Choose niacinamide to reduce shine."
              : "Choose a hydration serum with panthenol.",
        },
        { step: "Lightweight moisturizer", detail: "Support hydration without creating residue." },
        { step: "Broad-spectrum SPF 50", detail: "Essential for tone correction and post-acne mark control." },
      ],
      night: [
        { step: "Soft gel cleanse", detail: "Remove sunscreen and daily buildup without over-cleansing." },
        {
          step: acneScore > 56 ? "Azelaic acid treatment" : "Tone-support serum",
          detail:
            acneScore > 56
              ? "Target recurring congestion and redness."
              : "Maintain clarity with low-irritation actives.",
        },
        { step: "Barrier cream", detail: "Lock in moisture and reduce overnight irritation risk." },
        {
          step: "Eye support",
          detail: darkCircleScore > 44 ? "Use a caffeine eye gel." : "Use a lightweight hydrating eye cream.",
        },
      ],
    },
    lifestyleTips: [
      "Keep lighting, sleep timing, and photo conditions consistent so progress comparisons stay meaningful.",
      "Prioritize hydration and lower-glycemic meals if oiliness and congestion tend to flare together.",
      "Clean pillowcases, phone screens, and gym towels frequently to reduce repeated irritation and transfer.",
    ],
    highlights: [
      {
        label: "Cheek texture",
        detail: "Moderate surface texture is most visible across the central cheek zone.",
        severity: acneScore >= 52 ? "moderate" : "low",
        confidence: 73,
        top: "48%",
        left: "30%",
      },
      {
        label: "Under-eye fatigue",
        detail: "Brightness compression under the eye area suggests sleep or hydration strain.",
        severity: darkCircleScore >= 48 ? "moderate" : "low",
        confidence: 69,
        top: "33%",
        left: "58%",
      },
      {
        label: "Jawline activity",
        detail: "The lower face shows the most likely site for recurrent congestion or oil-driven variation.",
        severity: oilScore >= 56 ? "moderate" : "low",
        confidence: 71,
        top: "66%",
        left: "68%",
      },
    ],
    diagnostics: {
      poseCompleteness,
      lightingQuality,
      reconstructionConfidence,
      scanDepth,
    },
    confidence: {
      overall: reconstructionConfidence,
      tone: clamp(Math.round((frontSignal.balance + lightingQuality) / 2), 60, 96),
      concerns: clamp(Math.round((frontSignal.sharpness + frontSignal.contrast + sideCount * 12) / 2), 56, 92),
      routine: clamp(Math.round((score + lightingQuality) / 2), 62, 94),
    },
    qualityInsights: [
      {
        title: "Lighting stability",
        status: lightingQuality >= 80 ? "strong" : lightingQuality >= 66 ? "watch" : "improve",
        detail:
          lightingQuality >= 80
            ? "The uploaded set has enough tonal consistency for stronger visual confidence."
            : lightingQuality >= 66
              ? "Lighting is usable, but more even front lighting would strengthen confidence."
              : "The upload set would benefit from brighter, more even lighting.",
      },
      {
        title: "Pose coverage",
        status: poseCompleteness >= 90 ? "strong" : poseCompleteness >= 78 ? "watch" : "improve",
        detail:
          sideCount === 2
            ? "Front and both side profiles give the engine fuller facial coverage."
            : sideCount === 1
              ? "One supporting side photo helps, but both profiles would improve structural context."
              : "Adding both side profiles would improve structural context and confidence.",
      },
      {
        title: "Image sharpness",
        status: frontSignal.sharpness >= 70 ? "strong" : frontSignal.sharpness >= 54 ? "watch" : "improve",
        detail:
          frontSignal.sharpness >= 70
            ? "The front photo has solid edge detail for a browser-based pass."
            : frontSignal.sharpness >= 54
              ? "The front photo is acceptable, though a steadier shot would improve analysis quality."
              : "A sharper front-facing image would improve reliability for detailed texture reads.",
      },
    ],
  };
}

export function saveScanSession(session: ScanSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SCAN_STORAGE_KEY, JSON.stringify(session));

  const history = loadScanHistory();
  const nextHistory = [session, ...history.filter((item) => item.id !== session.id)].slice(0, 12);
  window.localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(nextHistory));
}

function normalizeScanSession(value: unknown) {
  if (!value || typeof value !== "object") return null;

  const candidate = value as Partial<ScanSession> & {
    images?: Record<ScanAngle, string | null>;
  };

  if (!candidate.images?.front) return null;

  const fallback = generateScanSession(candidate.images);

  return {
    ...fallback,
    ...candidate,
    confidence: candidate.confidence ?? fallback.confidence,
    qualityInsights: candidate.qualityInsights ?? fallback.qualityInsights,
    scanMetrics: candidate.scanMetrics ?? fallback.scanMetrics,
    highlights: candidate.highlights ?? fallback.highlights,
    diagnostics: candidate.diagnostics ?? fallback.diagnostics,
    ingredients: candidate.ingredients ?? fallback.ingredients,
    routine: candidate.routine ?? fallback.routine,
    lifestyleTips: candidate.lifestyleTips ?? fallback.lifestyleTips,
  } as ScanSession;
}

export function loadScanSession() {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(SCAN_STORAGE_KEY);
  if (!raw) return null;

  try {
    return normalizeScanSession(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function loadScanHistory() {
  if (typeof window === "undefined") return [] as ScanSession[];

  const raw = window.localStorage.getItem(SCAN_HISTORY_KEY);
  if (!raw) return [] as ScanSession[];

  try {
    const parsed = JSON.parse(raw) as unknown[];
    return parsed
      .map((item) => normalizeScanSession(item))
      .filter((item): item is ScanSession => Boolean(item));
  } catch {
    return [] as ScanSession[];
  }
}
