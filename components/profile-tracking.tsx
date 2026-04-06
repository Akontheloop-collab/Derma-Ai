"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, History, Sparkles } from "lucide-react";
import { UiCard } from "@/components/ui-card";
import { loadScanHistory, type ScanSession } from "@/lib/scan";

function formatDay(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(value));
}

export function ProfileTracking() {
  const [history, setHistory] = useState<ScanSession[]>([]);

  useEffect(() => {
    setHistory(loadScanHistory());
  }, []);

  const latest = history[0];
  const oldest = history[history.length - 1];
  const trend = useMemo(() => [...history].reverse().slice(-6), [history]);

  if (!latest) {
    return (
      <UiCard className="mt-12 rounded-[32px] p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04]">
          <History className="h-6 w-6 text-white/70" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-white">Tracking appears after your first analysis</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
          Once you run an analysis, DermaAI will keep recent sessions locally so the profile view can compare recovery, consistency, and image quality over time.
        </p>
        <Link
          href="/analysis"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-black transition-transform duration-200 hover:-translate-y-0.5"
        >
          Start your first analysis
          <ArrowRight className="h-4 w-4" />
        </Link>
      </UiCard>
    );
  }

  const improvement = oldest ? latest.score - oldest.score : 0;
  const averageConfidence = Math.round(
    history.reduce((sum, item) => sum + item.diagnostics.reconstructionConfidence, 0) / history.length,
  );

  return (
    <div className="mt-12 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <UiCard className="rounded-[32px]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Before / after</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Latest photo progression</h2>
          </div>
          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/45">
            Dynamic history
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { label: oldest ? "Earlier scan" : "Current scan", session: oldest ?? latest },
            { label: "Latest scan", session: latest },
          ].map(({ label, session }) => (
            <div key={label} className="rounded-[28px] border border-white/10 bg-black/25 p-3">
              <div className="overflow-hidden rounded-[22px] bg-[#08090b]">
                {session.images.front ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={session.images.front} alt={label} className="h-[320px] w-full object-contain" />
                ) : (
                  <div className="flex h-[320px] items-center justify-center">
                    <Camera className="h-8 w-8 text-white/40" />
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-white/40">{formatDay(session.capturedAt)}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-white">
                  {session.score}/100
                </div>
              </div>
            </div>
          ))}
        </div>
      </UiCard>

      <div className="grid gap-6">
        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Weekly progress</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Trend overview</h2>
          <div className="mt-8 flex h-[220px] items-end gap-4 rounded-[28px] border border-white/10 bg-black/25 p-5">
            {trend.map((item) => (
              <div key={item.id} className="flex flex-1 flex-col items-center gap-3">
                <div
                  className="w-full rounded-t-[18px] bg-gradient-to-t from-white/35 to-white/85"
                  style={{ height: `${item.score * 1.8}px` }}
                />
                <span className="text-xs text-white/45">{formatDay(item.capturedAt)}</span>
              </div>
            ))}
          </div>
        </UiCard>
        <UiCard className="rounded-[32px]">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Account performance</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Stored scans", value: String(history.length) },
              { label: "Score shift", value: `${improvement >= 0 ? "+" : ""}${improvement}` },
              { label: "Avg. confidence", value: `${averageConfidence}%` },
              { label: "Best score", value: `${Math.max(...history.map((item) => item.score))}/100` },
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/10 bg-black/25 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">{item.label}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-white/75" />
              <p className="text-sm font-medium text-white">What changed most</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-white/60">
              DermaAI compares recent image quality and visible pattern shifts over time, so the profile page becomes more useful as more structured uploads are added.
            </p>
          </div>
        </UiCard>
      </div>
    </div>
  );
}
