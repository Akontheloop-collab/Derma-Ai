"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import Link from "next/link";
import { UiCard } from "@/components/ui-card";
import { recommendationGroups } from "@/lib/data";
import { loadScanSession, type ScanSession } from "@/lib/scan";

export function RecommendationsDashboard() {
  const [session, setSession] = useState<ScanSession | null>(null);

  useEffect(() => {
    setSession(loadScanSession());
  }, []);

  const concernPriorities = useMemo(() => {
    if (!session) return [];
    return [...session.scanMetrics]
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [session]);

  if (!session) {
    return (
      <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">How DermaAI prioritizes</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Recommendation framework</h2>
          <div className="mt-6 space-y-4">
            {[
              "1. Stabilize the barrier and reduce irritation load.",
              "2. Introduce targeted actives based on visible concerns.",
              "3. Keep the routine light enough for long-term adherence.",
              "4. Match texture and finish to your tone and oil profile.",
            ].map((item) => (
              <div key={item} className="rounded-[22px] border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white/60">
                {item}
              </div>
            ))}
          </div>
        </UiCard>

        <div className="space-y-6">
          {recommendationGroups.map((group) => (
            <UiCard key={group.title} className="rounded-[32px]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">{group.title}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{group.title}</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/45">
                  Sample
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {group.items.map((item) => (
                  <div key={item.name} className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                    <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
                      {item.tag}
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-white">{item.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/60">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </UiCard>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 grid gap-6 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
      <div className="space-y-6">
        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Current skin priorities</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">What the latest analysis is prioritizing</h2>
          <div className="mt-6 space-y-4">
            {concernPriorities.map((item, index) => (
              <div key={item.label} className="rounded-[22px] border border-white/10 bg-black/25 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/38">Priority {index + 1}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white">{item.value}</p>
                    <p className="mt-1 text-xs text-white/40">{item.confidence}% confidence</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </UiCard>

        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Recommendation framework</p>
          <div className="mt-5 space-y-4">
            {session.qualityInsights.map((item) => (
              <div key={item.title} className="rounded-[22px] border border-white/10 bg-black/25 p-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-white/70" />
                  <p className="font-medium text-white">{item.title}</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/60">{item.detail}</p>
              </div>
            ))}
          </div>
        </UiCard>

        <UiCard className="rounded-[32px]">
          <div className="flex items-center gap-3">
            <Camera className="h-5 w-5 text-white/72" />
            <div>
              <p className="text-sm font-medium text-white">Want a cleaner recommendation set?</p>
              <p className="text-sm text-white/45">Upload brighter, sharper photos for stronger confidence.</p>
            </div>
          </div>
          <Link
            href="/analysis"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white transition-colors duration-200 hover:bg-white/[0.08]"
          >
            Re-run Analysis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </UiCard>
      </div>

      <div className="space-y-6">
        <UiCard className="rounded-[32px]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">Ingredient-led plan</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Personalized active stack</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/45">
              Live session
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {session.ingredients.map((item) => (
              <div key={item.name} className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/55">
                  {item.tag}
                </div>
                <h3 className="mt-5 text-lg font-medium text-white">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{item.detail}</p>
              </div>
            ))}
          </div>
        </UiCard>

        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Routine direction</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
              <p className="text-sm font-medium text-white">Morning</p>
              <div className="mt-4 space-y-4">
                {session.routine.morning.map((item, index) => (
                  <div key={item.step} className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-medium text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{item.step}</p>
                      <p className="mt-1 text-sm leading-6 text-white/58">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
              <p className="text-sm font-medium text-white">Night</p>
              <div className="mt-4 space-y-4">
                {session.routine.night.map((item, index) => (
                  <div key={item.step} className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-medium text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{item.step}</p>
                      <p className="mt-1 text-sm leading-6 text-white/58">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </UiCard>
      </div>
    </div>
  );
}
