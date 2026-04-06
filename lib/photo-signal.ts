"use client";

import type { PhotoSignal, ScanAngle } from "@/lib/scan";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function toPercent(value: number, max: number) {
  return clamp(Math.round((value / max) * 100), 0, 100);
}

export async function extractPhotoSignal(dataUrl: string, angle: ScanAngle): Promise<PhotoSignal> {
  const image = new Image();
  image.decoding = "async";

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("Image could not be decoded."));
    image.src = dataUrl;
  });

  const sampleWidth = 160;
  const sampleHeight = Math.max(160, Math.round((image.height / image.width) * sampleWidth));
  const canvas = document.createElement("canvas");
  canvas.width = sampleWidth;
  canvas.height = sampleHeight;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("Canvas context could not be initialized.");
  }

  context.drawImage(image, 0, 0, sampleWidth, sampleHeight);
  const imageData = context.getImageData(0, 0, sampleWidth, sampleHeight);
  const { data } = imageData;

  let luminanceSum = 0;
  let warmthSum = 0;
  let leftLuminanceSum = 0;
  let rightLuminanceSum = 0;
  let count = 0;
  const luminances: number[] = [];

  for (let index = 0; index < data.length; index += 4) {
    const r = data[index] ?? 0;
    const g = data[index + 1] ?? 0;
    const b = data[index + 2] ?? 0;
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    luminanceSum += luminance;
    warmthSum += r - b;
    luminances.push(luminance);

    const pixelIndex = index / 4;
    const x = pixelIndex % sampleWidth;
    if (x < sampleWidth / 2) {
      leftLuminanceSum += luminance;
    } else {
      rightLuminanceSum += luminance;
    }

    count += 1;
  }

  const averageLuminance = luminanceSum / count;
  const averageWarmth = warmthSum / count;
  const leftAverage = leftLuminanceSum / (count / 2);
  const rightAverage = rightLuminanceSum / (count / 2);

  let varianceSum = 0;
  let edgeEnergySum = 0;

  for (let y = 0; y < sampleHeight - 1; y += 1) {
    for (let x = 0; x < sampleWidth - 1; x += 1) {
      const index = y * sampleWidth + x;
      const right = index + 1;
      const down = index + sampleWidth;
      const luminance = luminances[index] ?? 0;
      const rightLuminance = luminances[right] ?? luminance;
      const downLuminance = luminances[down] ?? luminance;

      varianceSum += (luminance - averageLuminance) ** 2;
      edgeEnergySum += Math.abs(luminance - rightLuminance) + Math.abs(luminance - downLuminance);
    }
  }

  const contrast = toPercent(Math.sqrt(varianceSum / count), 90);
  const sharpness = toPercent(edgeEnergySum / count, 70);
  const brightness = toPercent(averageLuminance, 255);
  const warmth = clamp(Math.round(50 + (averageWarmth / 255) * 75), 0, 100);
  const balance = clamp(Math.round(100 - (Math.abs(leftAverage - rightAverage) / 255) * 180), 0, 100);

  return {
    angle,
    width: image.width,
    height: image.height,
    brightness,
    contrast,
    warmth,
    sharpness,
    balance,
  };
}
