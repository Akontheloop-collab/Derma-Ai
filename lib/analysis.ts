import type {
  AnalyzePayload,
  IngredientRecommendation,
  PhotoSignal,
  QualityInsight,
  RoutineStep,
  ScanAngle,
  ScanHighlight,
  ScanMetric,
  ScanSession,
} from "@/lib/scan";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function asPercent(value: number) {
  return clamp(Math.round(value), 0, 100);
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

function getToneProfile(front: PhotoSignal) {
  if (front.warmth >= 60 && front.brightness <= 56) return "Medium / warm beige";
  if (front.balance >= 58) return "Light-medium / neutral olive";
  return "Light-medium / neutral warm";
}

function getToneDescription(profile: string) {
  if (profile === "Light-medium / neutral olive") {
    return "Muted oat, olive-beige, and soft neutral finishes will usually sit most naturally against your undertone.";
  }

  if (profile === "Medium / warm beige") {
    return "Golden beige, muted sand, honey, and soft caramel neutrals will generally harmonize best with your undertone.";
  }

  return "Soft peach, balanced sand, and low-contrast beige tones will usually work best with your undertone.";
}

function buildMetrics({
  acneScore,
  pigmentationScore,
  darkCircleScore,
  hydrationScore,
  oilScore,
  confidenceBase,
}: {
  acneScore: number;
  pigmentationScore: number;
  darkCircleScore: number;
  hydrationScore: number;
  oilScore: number;
  confidenceBase: number;
}): ScanMetric[] {
  return [
    {
      label: "Acne Activity",
      value: metricLabel(acneScore, "negative"),
      score: acneScore,
      confidence: clamp(confidenceBase + 2, 58, 96),
    },
    {
      label: "Pigmentation",
      value: metricLabel(pigmentationScore, "negative"),
      score: pigmentationScore,
      confidence: clamp(confidenceBase - 2, 56, 94),
    },
    {
      label: "Dark Circles",
      value: metricLabel(darkCircleScore, "negative"),
      score: darkCircleScore,
      confidence: clamp(confidenceBase - 5, 54, 92),
    },
    {
      label: "Hydration Reserve",
      value: metricLabel(hydrationScore, "positive"),
      score: hydrationScore,
      confidence: clamp(confidenceBase + 1, 58, 95),
    },
    {
      label: "Oil Balance",
      value: metricLabel(oilScore, "negative"),
      score: oilScore,
      confidence: clamp(confidenceBase, 56, 94),
    },
  ];
}

function buildIngredients({
  acneScore,
  pigmentationScore,
  darkCircleScore,
  oilScore,
}: {
  acneScore: number;
  pigmentationScore: number;
  darkCircleScore: number;
  oilScore: number;
}): IngredientRecommendation[] {
  return [
    {
      name: acneScore > 54 ? "Azelaic Acid" : "Niacinamide",
      tag: "Texture focus",
      detail:
        acneScore > 54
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
  ];
}

function buildRoutine({
  acneScore,
  darkCircleScore,
  oilScore,
}: {
  acneScore: number;
  darkCircleScore: number;
  oilScore: number;
}): { morning: RoutineStep[]; night: RoutineStep[] } {
  return {
    morning: [
      { step: "Gentle cleanser", detail: "Keep the cleanse light so the barrier stays stable." },
      {
        step: "Balancing serum",
        detail:
          oilScore > 60
            ? "Choose niacinamide to reduce shine and visible pore activity."
            : "Choose a hydrating serum with panthenol or glycerin.",
      },
      { step: "Lightweight moisturizer", detail: "Support hydration without creating residue." },
      { step: "Broad-spectrum SPF 50", detail: "Essential for tone correction and post-acne mark control." },
    ],
    night: [
      { step: "Soft gel cleanse", detail: "Remove sunscreen and daily buildup without over-cleansing." },
      {
        step: acneScore > 54 ? "Azelaic acid treatment" : "Tone-support serum",
        detail:
          acneScore > 54
            ? "Target recurring congestion and visible redness."
            : "Maintain clarity with low-irritation actives.",
      },
      { step: "Barrier cream", detail: "Lock in moisture and reduce overnight irritation risk." },
      {
        step: "Eye support",
        detail: darkCircleScore > 44 ? "Use a caffeine eye gel." : "Use a lightweight hydrating eye cream.",
      },
    ],
  };
}

function buildHighlights({
  acneScore,
  darkCircleScore,
  oilScore,
  pigmentationScore,
  confidenceBase,
}: {
  acneScore: number;
  darkCircleScore: number;
  oilScore: number;
  pigmentationScore: number;
  confidenceBase: number;
}): ScanHighlight[] {
  return [
    {
      label: "Cheek texture",
      detail: "Texture variance is most visible across the central cheek region.",
      severity: acneScore >= 58 ? "elevated" : acneScore >= 42 ? "moderate" : "low",
      confidence: clamp(confidenceBase + 3, 58, 96),
      top: "49%",
      left: "30%",
    },
    {
      label: "Under-eye",
      detail: "Tone compression under the eyes suggests fatigue or hydration strain.",
      severity: darkCircleScore >= 54 ? "elevated" : darkCircleScore >= 38 ? "moderate" : "low",
      confidence: clamp(confidenceBase - 4, 54, 92),
      top: "34%",
      left: "59%",
    },
    {
      label: "Jawline",
      detail: "The lower face is the most likely site for congestion or oil-driven variation.",
      severity: oilScore >= 58 ? "elevated" : oilScore >= 42 ? "moderate" : "low",
      confidence: clamp(confidenceBase + 1, 56, 94),
      top: "68%",
      left: "66%",
    },
    {
      label: "Tone unevenness",
      detail: "Pigment variation is most likely to show through the outer cheek and temple transition.",
      severity: pigmentationScore >= 52 ? "moderate" : "low",
      confidence: clamp(confidenceBase - 2, 56, 92),
      top: "28%",
      left: "34%",
    },
  ];
}

function buildQualityInsights({
  lightingQuality,
  poseCompleteness,
  sharpness,
}: {
  lightingQuality: number;
  poseCompleteness: number;
  sharpness: number;
}): QualityInsight[] {
  return [
    {
      title: "Lighting stability",
      status: lightingQuality >= 82 ? "strong" : lightingQuality >= 68 ? "watch" : "improve",
      detail:
        lightingQuality >= 82
          ? "The uploaded set has enough tonal consistency for stronger visual confidence."
          : lightingQuality >= 68
            ? "Lighting is usable, though more even front lighting would improve the read."
            : "The upload set would benefit from brighter and more even lighting.",
    },
    {
      title: "Pose coverage",
      status: poseCompleteness >= 90 ? "strong" : poseCompleteness >= 76 ? "watch" : "improve",
      detail:
        poseCompleteness >= 90
          ? "Front and side coverage give the system fuller structural context."
          : poseCompleteness >= 76
            ? "The front photo is solid, but more profile context would improve confidence."
            : "Adding clearer supporting profile photos would materially improve structural context.",
    },
    {
      title: "Image sharpness",
      status: sharpness >= 72 ? "strong" : sharpness >= 56 ? "watch" : "improve",
      detail:
        sharpness >= 72
          ? "Edge detail is strong enough for a more stable texture read."
          : sharpness >= 56
            ? "The uploaded image is acceptable, though a steadier shot would improve reliability."
            : "A sharper primary photo would improve detailed texture analysis.",
    },
  ];
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function buildServerScanSession({ images, signals }: AnalyzePayload): ScanSession {
  const signalMap = new Map<ScanAngle, PhotoSignal>(signals.map((signal) => [signal.angle, signal]));
  const front = signalMap.get("front");

  if (!front || !images.front) {
    throw new Error("A front photo is required for analysis.");
  }

  const sideSignals = ["left", "right"]
    .map((angle) => signalMap.get(angle as ScanAngle))
    .filter((signal): signal is PhotoSignal => Boolean(signal));

  const sideCount = sideSignals.length;
  const sideSharpness = average(sideSignals.map((item) => item.sharpness));
  const sideBalance = average(sideSignals.map((item) => item.balance));

  const lightingQuality = asPercent(front.brightness * 0.38 + front.balance * 0.36 + front.contrast * 0.26);
  const poseCompleteness = asPercent(68 + sideCount * 11 + front.balance * 0.18 + sideBalance * 0.06);
  const reconstructionConfidence = asPercent(
    front.sharpness * 0.42 + lightingQuality * 0.24 + poseCompleteness * 0.26 + sideSharpness * 0.08,
  );
  const scanDepth = asPercent(reconstructionConfidence * 0.68 + sideCount * 11 + sideBalance * 0.08);
  const concernConfidence = asPercent(front.sharpness * 0.38 + front.contrast * 0.32 + sideCount * 8);

  const acneScore = clamp(Math.round(front.contrast * 0.52 + front.warmth * 0.34 + (100 - front.balance) * 0.16), 16, 84);
  const pigmentationScore = clamp(Math.round((100 - front.balance) * 0.45 + front.warmth * 0.3 + (100 - front.brightness) * 0.18), 14, 78);
  const darkCircleScore = clamp(Math.round((100 - front.brightness) * 0.62 + front.contrast * 0.16), 12, 76);
  const oilScore = clamp(Math.round(front.brightness * 0.34 + front.warmth * 0.18 + front.contrast * 0.14), 18, 74);
  const hydrationScore = clamp(Math.round((100 - oilScore) * 0.44 + front.balance * 0.32 + lightingQuality * 0.18), 26, 88);
  const score = clamp(
    Math.round(
      100 -
        acneScore * 0.18 -
        pigmentationScore * 0.15 -
        darkCircleScore * 0.12 -
        oilScore * 0.1 +
        hydrationScore * 0.22 +
        lightingQuality * 0.04,
    ),
    58,
    94,
  );

  const toneProfile = getToneProfile(front);
  const metrics = buildMetrics({
    acneScore,
    pigmentationScore,
    darkCircleScore,
    hydrationScore,
    oilScore,
    confidenceBase: concernConfidence,
  });

  const qualityInsights = buildQualityInsights({
    lightingQuality,
    poseCompleteness,
    sharpness: front.sharpness,
  });

  return {
    id: `scan-${Date.now()}`,
    capturedAt: new Date().toISOString(),
    processingMode: "server-photo-analysis",
    analysisVersion: "server-v2",
    images,
    score,
    summary:
      acneScore > 56
        ? "Visible activity is concentrated through the lower cheek and jawline, with moderate tone variation across the mid-face and under-eye region."
        : pigmentationScore > 50
          ? "Tone variation is more visible than texture instability, particularly through the outer cheek and under-eye region."
          : "Your uploaded set reads relatively stable overall, with mild texture variation through the cheeks and some fatigue markers around the eye area.",
    toneProfile,
    toneDescription: getToneDescription(toneProfile),
    scanMetrics: metrics,
    ingredients: buildIngredients({ acneScore, pigmentationScore, darkCircleScore, oilScore }),
    routine: buildRoutine({ acneScore, darkCircleScore, oilScore }),
    lifestyleTips: [
      "Keep lighting, sleep timing, and photo conditions consistent so future comparisons stay meaningful.",
      "Prioritize hydration density and lower-glycemic meals if oiliness and congestion tend to flare together.",
      "Wash pillowcases, phone screens, and gym towels frequently to reduce repeated irritation and transfer.",
    ],
    highlights: buildHighlights({
      acneScore,
      darkCircleScore,
      oilScore,
      pigmentationScore,
      confidenceBase: concernConfidence,
    }),
    diagnostics: {
      poseCompleteness,
      lightingQuality,
      reconstructionConfidence,
      scanDepth,
    },
    confidence: {
      overall: reconstructionConfidence,
      tone: asPercent((front.balance + front.warmth + lightingQuality) / 3),
      concerns: concernConfidence,
      routine: asPercent((score + lightingQuality + hydrationScore) / 3),
    },
    qualityInsights,
  };
}
