"use client";

import { ScanOrbitPreview } from "@/components/scan-orbit-preview";

export function FaceScan() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] rounded-[40px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
      <ScanOrbitPreview theme="dark" className="shadow-inner" />
    </div>
  );
}
