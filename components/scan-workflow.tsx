"use client";

import type { DragEvent } from "react";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  Upload,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { extractPhotoSignal } from "@/lib/photo-signal";
import { saveScanSession, scanAngles, type AnalyzePayload, type ScanAngle, type ScanSession } from "@/lib/scan";

type ScanImages = Record<ScanAngle, string | null>;

const initialImages: ScanImages = {
  front: null,
  left: null,
  right: null,
};

const processingSteps = [
  "Extracting photo quality and structure signals",
  "Running server-side skin analysis",
  "Preparing your personalized dashboard",
];

type PhotoSlotCardProps = {
  angle: {
    key: ScanAngle;
    label: string;
    instruction: string;
  };
  image: string | null;
  required?: boolean;
  emphasis?: "primary" | "secondary";
  isDragging: boolean;
  onOpen: () => void;
  onClear: () => void;
  onDragOver: (event: DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
};

function PhotoSlotCard({
  angle,
  image,
  required = false,
  emphasis = "secondary",
  isDragging,
  onOpen,
  onClear,
  onDragOver,
  onDragLeave,
  onDrop,
}: PhotoSlotCardProps) {
  const isPrimary = emphasis === "primary";

  return (
    <div
      className={cn(
        "rounded-[30px] border p-4 transition-colors duration-200",
        isDragging ? "border-white/30 bg-white/[0.06]" : "border-white/10 bg-black/20",
      )}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className={cn("flex gap-4", isPrimary ? "flex-col sm:flex-row sm:items-start sm:justify-between" : "items-start justify-between")}>
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <p className={cn("font-medium text-white", isPrimary ? "text-xl" : "text-lg")}>{angle.label}</p>
            {image ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" /> : null}
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/40">{required ? "Required" : "Optional"}</p>
          <p className={cn("mt-4 max-w-2xl text-white/58", isPrimary ? "text-sm leading-7" : "text-sm leading-6")}>
            {angle.instruction}
          </p>
        </div>
        {!image ? (
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
            <ImagePlus className="h-5 w-5 text-white/42" />
          </div>
        ) : null}
      </div>

      <div className={cn("mt-5 overflow-hidden rounded-[24px] border border-white/10 bg-[#050506]", isPrimary ? "min-h-[360px]" : "min-h-[260px]")}>
        {image ? (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_24%),#060708] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={angle.label}
              className={cn("w-full rounded-[18px] object-contain", isPrimary ? "h-[360px] md:h-[400px]" : "h-[260px]")}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpen}
            className={cn("flex w-full flex-col items-center justify-center gap-5 px-8 text-center", isPrimary ? "h-[360px] md:h-[400px]" : "h-[260px]")}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-[24px] border border-white/10 bg-white/[0.04]">
              <Upload className="h-6 w-6 text-white/68" />
            </div>
            <div className="max-w-sm">
              <p className="text-base font-medium text-white">
                {required ? "Upload your main front-facing analysis photo" : "Upload a supporting side profile"}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/50">
                Drag and drop here, or browse from your device.
              </p>
            </div>
          </button>
        )}
      </div>

      <div className={cn("mt-5 grid gap-3", isPrimary ? "sm:grid-cols-[minmax(0,1fr)_auto]" : "md:grid-cols-[minmax(0,1fr)_auto]")}>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white transition-colors duration-200 hover:bg-white/[0.08]"
        >
          <Upload className="h-4 w-4" />
          {image ? "Replace Photo" : "Upload Photo"}
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={!image}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/72 transition-colors duration-200 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-4 w-4" />
          Clear
        </button>
      </div>
    </div>
  );
}

export function ScanWorkflow() {
  const router = useRouter();
  const fileInputRefs = useRef<Record<ScanAngle, HTMLInputElement | null>>({
    front: null,
    left: null,
    right: null,
  });

  const [images, setImages] = useState<ScanImages>(initialImages);
  const [isDragging, setIsDragging] = useState<ScanAngle | null>(null);
  const [processingIndex, setProcessingIndex] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [serverMode, setServerMode] = useState<"idle" | "server" | "fallback">("idle");

  const completedCount = useMemo(() => scanAngles.filter((angle) => images[angle.key]).length, [images]);
  const hasRequiredImage = Boolean(images.front);

  function setFileInputRef(angle: ScanAngle, node: HTMLInputElement | null) {
    fileInputRefs.current[angle] = node;
  }

  function saveImage(angle: ScanAngle, dataUrl: string) {
    setImages((current) => ({
      ...current,
      [angle]: dataUrl,
    }));
    setUploadError(null);
  }

  function handleFile(angle: ScanAngle, file: File | null) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload a valid image file in JPG, PNG, HEIC, or WEBP format.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        saveImage(angle, result);
      }
    };
    reader.readAsDataURL(file);
  }

  function clearImage(angle: ScanAngle) {
    setImages((current) => ({
      ...current,
      [angle]: null,
    }));

    const input = fileInputRefs.current[angle];
    if (input) {
      input.value = "";
    }
  }

  async function runAnalysis() {
    if (!images.front) {
      setUploadError("Upload at least a clear front photo before generating results.");
      return;
    }

    setUploadError(null);
    setServerMode("idle");

    try {
      setProcessingIndex(0);
      const signals = await Promise.all(
        scanAngles
          .filter((angle) => images[angle.key])
          .map(async (angle) => {
            const image = images[angle.key];
            if (!image) return null;
            return extractPhotoSignal(image, angle.key);
          }),
      );

      setProcessingIndex(1);

      const payload: AnalyzePayload = {
        images,
        signals: signals.filter((signal): signal is NonNullable<typeof signal> => signal !== null),
      };

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(error?.error ?? "The analysis request failed.");
      }

      const data = (await response.json()) as { session?: ScanSession };
      if (!data.session) {
        throw new Error("No analysis session was returned.");
      }

      setProcessingIndex(2);
      setServerMode("server");
      await new Promise((resolve) => window.setTimeout(resolve, 400));
      saveScanSession(data.session);
      router.push("/results");
    } catch (error) {
      setProcessingIndex(null);
      setServerMode("fallback");
      setUploadError(
        error instanceof Error
          ? error.message
          : "The analysis engine could not process this upload set.",
      );
    }
  }

  return (
    <div className="mt-12 grid gap-8 xl:grid-cols-[minmax(0,1.32fr)_360px]">
      <div className="rounded-[40px] border border-white/10 bg-[#0b0b0d] p-4 shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-6">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.02] p-4 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_320px]">
            <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,#101113_0%,#060607_100%)] p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Photo intake</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white">Upload clear face photos</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
                    Use one strong front photo as the primary analysis input, then add left and right profiles if you want more context.
                  </p>
                </div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/55">
                  {completedCount}/3 added
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <PhotoSlotCard
                  angle={scanAngles[0]}
                  image={images.front}
                  required
                  emphasis="primary"
                  isDragging={isDragging === "front"}
                  onOpen={() => fileInputRefs.current.front?.click()}
                  onClear={() => clearImage("front")}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging("front");
                  }}
                  onDragLeave={() => setIsDragging((current) => (current === "front" ? null : current))}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(null);
                    handleFile("front", event.dataTransfer.files?.[0] ?? null);
                  }}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  {scanAngles.slice(1).map((angle) => (
                    <PhotoSlotCard
                      key={angle.key}
                      angle={angle}
                      image={images[angle.key]}
                      isDragging={isDragging === angle.key}
                      onOpen={() => fileInputRefs.current[angle.key]?.click()}
                      onClear={() => clearImage(angle.key)}
                      onDragOver={(event) => {
                        event.preventDefault();
                        setIsDragging(angle.key);
                      }}
                      onDragLeave={() => setIsDragging((current) => (current === angle.key ? null : current))}
                      onDrop={(event) => {
                        event.preventDefault();
                        setIsDragging(null);
                        handleFile(angle.key, event.dataTransfer.files?.[0] ?? null);
                      }}
                    />
                  ))}
                </div>

                {scanAngles.map((angle) => (
                  <input
                    key={angle.key}
                    ref={(node) => setFileInputRef(angle.key, node)}
                    type="file"
                    accept="image/*,.heic,.heif"
                    className="hidden"
                    onChange={(event) => handleFile(angle.key, event.target.files?.[0] ?? null)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">Recommended photo quality</p>
                <div className="mt-5 space-y-3">
                  {[
                    "Use soft daylight or a bright indoor light facing your face.",
                    "Keep hair away from the forehead, cheeks, and jawline.",
                    "Avoid heavy filters, beauty mode, or extreme shadows.",
                    "The front photo is required. Side photos improve confidence.",
                  ].map((item) => (
                    <div key={item} className="rounded-[20px] border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white/62">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-white/72" />
                  <div>
                    <p className="text-sm font-medium text-white">Photo analysis engine</p>
                    <p className="text-sm text-white/45">
                      {serverMode === "server"
                        ? "Server-backed analysis completed"
                        : serverMode === "fallback"
                          ? "Server analysis failed on the last attempt"
                          : "Upload-first workflow with server-backed analysis"}
                    </p>
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  {processingSteps.map((step, index) => {
                    const active = processingIndex === index;
                    const done = processingIndex !== null && processingIndex > index;
                    return (
                      <div key={step} className="rounded-[22px] border border-white/10 bg-black/25 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-sm font-medium text-white/92">{step}</p>
                          <span className="text-xs uppercase tracking-[0.16em] text-white/35">
                            {done ? "Done" : active ? "Running" : "Waiting"}
                          </span>
                        </div>
                        <div className="mt-3 h-2 rounded-full bg-white/10">
                          <motion.div
                            animate={{ width: done ? "100%" : active ? "74%" : "0%" }}
                            className="h-2 rounded-full bg-gradient-to-r from-white/90 to-white/40"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-medium text-white">Before you generate results</p>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  DermaAI now uses uploaded photos instead of live auto-scanning. The upload set is analyzed through a server route so the results payload is generated outside the browser UI layer.
                </p>
                {uploadError ? (
                  <div className="mt-4 flex items-start gap-3 rounded-[20px] border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-200">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{uploadError}</p>
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={() => void runAnalysis()}
                  disabled={!hasRequiredImage || processingIndex !== null}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {processingIndex !== null ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Generating Results
                    </>
                  ) : (
                    <>
                      Analyze Photos
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5">
          <p className="text-sm font-medium text-white">What this page now does</p>
          <div className="mt-4 space-y-3">
            {[
              "You upload one clear front photo and optionally both side profiles.",
              "The system generates a consistent browser-side analysis session from those photos.",
              "Results, recommendations, and profile tracking continue to work with the uploaded set.",
            ].map((item) => (
              <div key={item} className="rounded-[20px] border border-white/10 bg-black/25 p-4 text-sm leading-7 text-white/60">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-start gap-3">
            <TriangleAlert className="mt-0.5 h-5 w-5 text-white/65" />
            <div>
              <p className="text-sm font-medium text-white">Important note</p>
              <p className="mt-2 text-sm leading-7 text-white/60">
                This is a photo-based educational guidance tool. It is not a medical diagnosis system and should not be used for treatment decisions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
