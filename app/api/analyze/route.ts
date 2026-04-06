import { NextResponse } from "next/server";
import { buildServerScanSession } from "@/lib/analysis";
import type { AnalyzePayload, PhotoSignal, ScanAngle } from "@/lib/scan";

function isPhotoSignal(value: unknown): value is PhotoSignal {
  if (!value || typeof value !== "object") return false;

  const signal = value as Record<string, unknown>;

  return (
    (signal.angle === "front" || signal.angle === "left" || signal.angle === "right") &&
    typeof signal.width === "number" &&
    typeof signal.height === "number" &&
    typeof signal.brightness === "number" &&
    typeof signal.contrast === "number" &&
    typeof signal.warmth === "number" &&
    typeof signal.sharpness === "number" &&
    typeof signal.balance === "number"
  );
}

function isImageMap(value: unknown): value is Record<ScanAngle, string | null> {
  if (!value || typeof value !== "object") return false;

  const imageMap = value as Record<string, unknown>;
  return ["front", "left", "right"].every((key) => {
    const entry = imageMap[key];
    return entry === null || typeof entry === "string";
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AnalyzePayload>;

    if (!isImageMap(body.images) || !Array.isArray(body.signals) || !body.signals.every(isPhotoSignal)) {
      return NextResponse.json(
        { error: "Invalid analysis payload. Expected images and computed photo signals." },
        { status: 400 },
      );
    }

    if (!body.images.front) {
      return NextResponse.json({ error: "A front photo is required for analysis." }, { status: 400 });
    }

    const session = buildServerScanSession({
      images: body.images,
      signals: body.signals,
    });

    return NextResponse.json({ session });
  } catch {
    return NextResponse.json(
      { error: "The analysis engine could not process this upload set." },
      { status: 500 },
    );
  }
}
