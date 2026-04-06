import type { Route } from "next";
import {
  Activity,
  Camera,
  Droplets,
  MoonStar,
  ScanFace,
  ShieldCheck,
  Sparkles,
  SunMedium,
} from "lucide-react";

export const navigation = [
  { label: "Overview", href: "/" },
  { label: "Analysis", href: "/analysis" },
  { label: "Results", href: "/results" },
  { label: "Recommendations", href: "/recommendations" },
  { label: "Profile", href: "/profile" },
] satisfies Array<{ label: string; href: Route }>;

export const features = [
  {
    title: "AI Skin Analysis",
    description: "Maps visible texture shifts, pores, acne clusters, and hydration signals with calm clinical clarity.",
    icon: ScanFace,
  },
  {
    title: "Tone Detection",
    description: "Interprets tone and undertone using balanced facial regions inspired by modern K-beauty analysis.",
    icon: Sparkles,
  },
  {
    title: "Smart Recommendations",
    description: "Translates analysis into ingredient priorities, routine sequencing, and recovery-focused product picks.",
    icon: ShieldCheck,
  },
  {
    title: "Progress Tracking",
    description: "Measures skin stability over time so routines evolve with your face instead of against it.",
    icon: Activity,
  },
];

export const testimonials = [
  {
    quote:
      "DermaAI makes skin diagnostics feel closer to a premium health product than a beauty app. The clarity is what stands out.",
    name: "Mina Seo",
    role: "Product Lead, Skinlab",
  },
  {
    quote:
      "The results dashboard is the first interface I have seen that explains tone, acne, and recovery status without overwhelming the user.",
    name: "Ava Sterling",
    role: "Clinical Aesthetician",
  },
  {
    quote:
      "It gives our team a calm, credible AI layer for skincare onboarding and progress conversations.",
    name: "Daniel Park",
    role: "Founder, Derm Studio",
  },
];

export const scanMetrics = [
  { label: "Acne Activity", value: "Moderate", score: 64 },
  { label: "Pigmentation", value: "Low", score: 28 },
  { label: "Dark Circles", value: "Mild", score: 41 },
  { label: "Oil Balance", value: "Elevated", score: 71 },
];

export const ingredients = [
  { name: "Niacinamide", tag: "Barrier balance", detail: "Supports oil regulation and reduces post-acne visibility." },
  { name: "Azelaic Acid", tag: "Tone clarity", detail: "Targets redness, congestion, and uneven pigmentation." },
  { name: "Panthenol", tag: "Recovery support", detail: "Helps restore comfort after active treatment cycles." },
  { name: "Caffeine", tag: "Eye depuffing", detail: "Useful for dark circles with puffiness and tiredness markers." },
];

export const routine = {
  morning: [
    { step: "Low-foam cleanser", detail: "Reset oil without stripping." },
    { step: "Niacinamide serum", detail: "Calm shine and support pores." },
    { step: "Ceramide moisturizer", detail: "Hold hydration evenly." },
    { step: "SPF 50 mineral sunscreen", detail: "Protect against pigment rebound." },
  ],
  night: [
    { step: "Gentle gel cleanse", detail: "Lift sunscreen and surface debris." },
    { step: "Azelaic acid treatment", detail: "Refine texture and marks." },
    { step: "Panthenol cream", detail: "Buffer irritation overnight." },
    { step: "Eye caffeine gel", detail: "Target puffiness and dullness." },
  ],
};

export const lifestyleTips = [
  "Prioritize a consistent sleep window to reduce eye-area dullness and cortisol-driven breakouts.",
  "Shift toward lower-glycemic meals and hydration density to stabilize oiliness and inflammation.",
  "Keep pillowcases, phone screens, and workout towels on short wash cycles to reduce bacterial transfer.",
];

export const recommendationGroups = [
  {
    title: "Ingredient Priorities",
    items: [
      { name: "Niacinamide 5%", tag: "Best for Acne", subtitle: "Balances sebum with low irritation risk." },
      { name: "Azelaic Acid 10%", tag: "Tone Refinement", subtitle: "Improves post-acne marks and unevenness." },
      { name: "Ceramide Complex", tag: "Hydration Boost", subtitle: "Protects barrier resilience while actives work." },
    ],
  },
  {
    title: "Product Directions",
    items: [
      { name: "Barrier-first gel cleanser", tag: "Daily Essential", subtitle: "Soft surfactants, fragrance-free, pH conscious." },
      { name: "Light emulsion moisturizer", tag: "Hydration Boost", subtitle: "Comfortable for combination or oily skin." },
      { name: "Mineral sunscreen fluid", tag: "Pigment Defense", subtitle: "High protection, elegant no-cast finish." },
    ],
  },
];

export const profileStats = [
  { label: "Consistency", value: "91%" },
  { label: "Hydration", value: "+18%" },
  { label: "Breakout Load", value: "-27%" },
  { label: "Tone Evenness", value: "+12%" },
];

export const dashboardHighlights = [
  { title: "Skin score", value: "78/100", icon: ShieldCheck },
  { title: "Tone profile", value: "Light-medium / neutral warm", icon: SunMedium },
  { title: "Hydration reserve", value: "Recovering", icon: Droplets },
  { title: "Night routine", value: "4 steps", icon: MoonStar },
];

export const analysisActions = [
  { label: "Upload image", icon: Camera },
  { label: "Add side angles", icon: ScanFace },
];
