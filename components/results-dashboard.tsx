"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { ChartBars } from "@/components/chart-bars";
import { MetricRing } from "@/components/metric-ring";
import { loadScanHistory, loadScanSession, type QualityInsight, type ScanHighlight, type ScanSession } from "@/lib/scan";
import { cn } from "@/lib/utils";

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function CapturedScanCard({
  label,
  image,
}: {
  label: string;
  image: string | null;
}) {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,#0c0d0f_0%,#060708_100%)]">
      <div className="absolute left-4 top-4 z-10 rounded-full border border-white/10 bg-black/65 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/55">
        {label}
      </div>
      {image ? (
        <div className="flex h-[220px] items-center justify-center p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={label} className="h-full w-full rounded-[18px] object-contain" />
        </div>
      ) : (
        <div className="flex h-[220px] items-center justify-center">
          <Camera className="h-8 w-8 text-white/38" />
        </div>
      )}
    </div>
  );
}

function ConfidenceTile({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-black/25 p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-white/40">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-white">{value}%</p>
    </div>
  );
}

function QualityInsightCard({ insight }: { insight: QualityInsight }) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-black/25 p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium text-white">{insight.title}</p>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.16em]",
            insight.status === "strong"
              ? "bg-emerald-500/12 text-emerald-300"
              : insight.status === "watch"
                ? "bg-amber-500/10 text-amber-300"
                : "bg-white/[0.06] text-white/55",
          )}
        >
          {insight.status}
        </span>
      </div>
      <p className="mt-3 text-sm leading-7 text-white/60">{insight.detail}</p>
    </div>
  );
}

export function ResultsDashboard() {
  const [session, setSession] = useState<ScanSession | null>(null);
  const [historyCount, setHistoryCount] = useState(0);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);

  useEffect(() => {
    const nextSession = loadScanSession();
    setSession(nextSession);
    setHistoryCount(loadScanHistory().length);
    setActiveHighlightIndex(0);
  }, []);

  const activeHighlight = useMemo(() => {
    if (!session) return null;
    return session.highlights[activeHighlightIndex] ?? session.highlights[0] ?? null;
  }, [activeHighlightIndex, session]);

  if (!session) {
    return (
      <div className="mt-12 rounded-[32px] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04]">
          <Camera className="h-6 w-6 text-white/70" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-white">No analysis session yet</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/58">
          Upload a front photo first and optionally both side profiles. Once the session is generated, your results will appear here automatically.
        </p>
        <Link
          href="/analysis"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform duration-200 hover:-translate-y-0.5"
        >
          Start Photo Analysis
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_380px]">
        <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Annotated front photo</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Detected focus regions</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/45">
                  {session.processingMode === "server-photo-analysis" ? "Server analysis" : "Fallback analysis"}
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_22%),linear-gradient(180deg,#0c0d0f_0%,#050607_100%)] p-4">
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-black">
                  {session.images.front ? (
                    <div className="flex min-h-[460px] items-center justify-center bg-[#050506] p-4 sm:min-h-[540px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={session.images.front} alt="Front analysis view" className="h-full w-full max-h-[620px] rounded-[18px] object-contain" />
                    </div>
                  ) : (
                    <div className="flex min-h-[460px] items-center justify-center">
                      <Camera className="h-10 w-10 text-white/35" />
                    </div>
                  )}

                  {session.highlights.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveHighlightIndex(index)}
                      className="absolute z-10"
                      style={{ top: item.top, left: item.left }}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200",
                          activeHighlight?.label === item.label
                            ? "border-white bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.12)]"
                            : "border-white/45 bg-black/70",
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", activeHighlight?.label === item.label ? "bg-black" : "bg-white")} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {session.highlights.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveHighlightIndex(index)}
                    className={cn(
                      "rounded-[20px] border p-4 text-left transition-colors duration-200",
                      activeHighlight?.label === item.label
                        ? "border-white/30 bg-white/[0.07]"
                        : "border-white/10 bg-black/20 hover:bg-white/[0.04]",
                    )}
                  >
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <div className="mt-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.14em]">
                      <span className="text-white/40">{item.severity}</span>
                      <span className="text-white/40">{item.confidence}% conf.</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5">
              <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">Active annotation</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{activeHighlight?.label ?? "No region selected"}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">{activeHighlight?.detail}</p>
                {activeHighlight ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-white/40">Severity</p>
                      <p className="mt-2 text-lg font-medium text-white">{activeHighlight.severity}</p>
                    </div>
                    <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-white/40">Confidence</p>
                      <p className="mt-2 text-lg font-medium text-white">{activeHighlight.confidence}%</p>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <CapturedScanCard label="Left profile" image={session.images.left} />
                <CapturedScanCard label="Right profile" image={session.images.right} />
              </div>

              <div className="mt-4 rounded-[28px] border border-white/10 bg-black/25 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/40">Clinical-style summary</p>
                    <p className="mt-2 text-lg font-medium text-white">{session.toneProfile}</p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.16em] text-white/40">{formatTimestamp(session.capturedAt)}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/60">{session.summary}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">Overall score</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Skin score</h2>
              </div>
              <MetricRing value={session.score} label="Generated from the latest analysis set" tone="warm" variant="dark" />
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Confidence model</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">How stable this read is</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ConfidenceTile label="Overall" value={session.confidence.overall} />
              <ConfidenceTile label="Tone read" value={session.confidence.tone} />
              <ConfidenceTile label="Concern read" value={session.confidence.concerns} />
              <ConfidenceTile label="Routine fit" value={session.confidence.routine} />
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Image quality</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Upload reliability notes</h2>
            <div className="mt-6 space-y-3">
              {session.qualityInsights.map((insight) => (
                <QualityInsightCard key={insight.title} insight={insight} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Skin issues breakdown</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Condition visibility</h2>
          <div className="mt-6">
            <ChartBars data={session.scanMetrics} variant="dark" />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Pose completeness", value: `${session.diagnostics.poseCompleteness}%` },
              { label: "Lighting quality", value: `${session.diagnostics.lightingQuality}%` },
              { label: "Depth confidence", value: `${session.diagnostics.scanDepth}%` },
            ].map((item) => (
              <div key={item.label} className="rounded-[20px] border border-white/10 bg-black/25 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-white/40">{item.label}</p>
                <p className="mt-2 text-lg font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Tone & undertone</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{session.toneProfile}</h3>
            <p className="mt-4 text-sm leading-7 text-white/58">{session.toneDescription}</p>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Platform signal</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Processing mode", value: session.processingMode === "server-photo-analysis" ? "Server" : "Fallback" },
                { label: "Analysis version", value: session.analysisVersion },
                { label: "History items", value: String(historyCount) },
                { label: "Confidence state", value: session.confidence.overall >= 80 ? "Strong" : "Watch" },
              ].map((item) => (
                <div key={item.label} className="rounded-[20px] border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/40">{item.label}</p>
                  <p className="mt-2 text-lg font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Recommended ingredients</p>
          <div className="mt-5 space-y-4">
            {session.ingredients.map((item) => (
              <div key={item.name} className="rounded-[22px] border border-white/10 bg-black/25 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-white">{item.name}</p>
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/55">{item.tag}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/58">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Suggested routine</p>
          <div className="mt-5">
            <p className="text-sm font-medium text-white/80">Morning</p>
            <div className="mt-4 space-y-4">
              {session.routine.morning.map((item, index) => (
                <div key={item.step} className="flex gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-sm font-medium text-white">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-white">{item.step}</p>
                    <p className="mt-1 text-sm text-white/58">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm font-medium text-white/80">Night</p>
              <div className="mt-4 space-y-4">
                {session.routine.night.map((item, index) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-sm font-medium text-white">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.step}</p>
                      <p className="mt-1 text-sm text-white/58">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">Lifestyle & diet tips</p>
          <div className="mt-5 space-y-4">
            {session.lifestyleTips.map((tip) => (
              <div key={tip} className="rounded-[22px] border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white/58">
                {tip}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[22px] border border-white/10 bg-black/25 p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
              <p className="text-sm font-medium text-white">Server-backed session recorded</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-white/58">
              This dashboard is generated from the latest uploaded analysis set. Use consistent lighting and framing to make future comparisons more reliable.
            </p>
          </div>
          <div className="mt-6 rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-white/75" />
              <Sparkles className="h-5 w-5 text-white/75" />
            </div>
            <p className="mt-3 text-sm leading-7 text-white/58">
              This is a browser-assisted guidance experience, not a medical diagnosis tool. Use it for skincare planning and progress review, not treatment decisions.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
