"use client";

import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";
import { scanAngles, type ScanAngle } from "@/lib/scan";
import { cn } from "@/lib/utils";

type ScanOrbitPreviewProps = {
  activeAngle?: ScanAngle;
  images?: Partial<Record<ScanAngle, string | null>>;
  className?: string;
  compact?: boolean;
  theme?: "light" | "dark";
};

const transforms: Record<ScanAngle, string> = {
  left: "translateX(-18%) rotateY(46deg) translateZ(-40px)",
  front: "translateX(0%) rotateY(0deg) translateZ(20px)",
  right: "translateX(18%) rotateY(-46deg) translateZ(-40px)",
};

export function ScanOrbitPreview({
  activeAngle = "front",
  images,
  className,
  compact = false,
  theme = "light",
}: ScanOrbitPreviewProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[32px]",
        isDark
          ? "bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,#111214_0%,#050506_100%)]"
          : "bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_28%),linear-gradient(180deg,#f6efe5_0%,#e8d7c6_100%)]",
        compact ? "min-h-[250px]" : "min-h-[420px]",
        className,
      )}
      style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
    >
      <div
        className={cn(
          "absolute inset-0",
          isDark
            ? "bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.12),transparent_30%)]"
            : "bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.65),transparent_30%)]",
        )}
      />
      <motion.div
        aria-hidden
        className={cn(
          "absolute inset-x-[12%] top-[12%] h-[56%] rounded-full border",
          isDark ? "border-white/20" : "border-white/70",
        )}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className={cn(
          "absolute inset-x-[20%] top-[20%] h-[42%] rounded-full border",
          isDark ? "border-white/12" : "border-white/50",
        )}
        animate={{ scale: [1.04, 1, 1.04] }}
        transition={{ duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className={cn(
          "absolute left-[12%] right-[12%] top-[18%] h-24 rounded-full blur-md",
          isDark
            ? "bg-gradient-to-b from-white/0 via-white/18 to-white/0"
            : "bg-gradient-to-b from-white/0 via-white/60 to-white/0",
        )}
        animate={{ y: compact ? [0, 120, 0] : [0, 180, 0] }}
        transition={{ duration: 3.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        {scanAngles.map((angle) => {
          const selected = angle.key === activeAngle;
          const image = images?.[angle.key];

          return (
            <motion.div
              key={angle.key}
              className={cn(
                "absolute w-[34%] max-w-[220px] rounded-[28px] border p-3 backdrop-blur-md",
                isDark
                  ? "border-white/10 bg-white/[0.04] shadow-[0_24px_64px_rgba(0,0,0,0.38)]"
                  : "border-white/60 bg-white/40 shadow-soft",
                selected ? "z-20" : "z-10",
              )}
              style={{ transform: transforms[angle.key] }}
              animate={{
                y: selected ? [0, -6, 0] : [0, 6, 0],
                scale: selected ? 1.02 : 0.94,
                opacity: selected ? 1 : 0.86,
              }}
              transition={{
                duration: selected ? 2.2 : 3.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <div
                className={cn(
                  "overflow-hidden rounded-[22px]",
                  compact ? "h-36" : "h-52",
                  isDark ? "bg-white/[0.04]" : "bg-white/60",
                )}
              >
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={image} alt={`${angle.label} photo`} className="h-full w-full object-cover" />
                ) : (
                  <div
                    className={cn(
                      "relative flex h-full items-center justify-center",
                      isDark
                        ? "bg-gradient-to-b from-[#151618] to-[#0a0b0d]"
                        : "bg-gradient-to-b from-[#e7d7c6] to-[#d7baa0]",
                    )}
                  >
                    <div className={cn("absolute inset-4 rounded-[18px] border", isDark ? "border-white/14" : "border-white/70")} />
                    <div className={cn("absolute inset-y-8 left-1/2 w-px -translate-x-1/2", isDark ? "bg-white/20" : "bg-white/75")} />
                    <div className={cn("absolute inset-x-8 top-1/2 h-px -translate-y-1/2", isDark ? "bg-white/20" : "bg-white/75")} />
                    <div
                      className={cn(
                        "flex h-16 w-16 items-center justify-center rounded-3xl shadow-sm",
                        isDark ? "bg-white/10" : "bg-white/80",
                      )}
                    >
                      {selected ? (
                        <Sparkles className={cn("h-6 w-6", isDark ? "text-white" : "text-stone-700")} />
                      ) : (
                        <Camera className={cn("h-6 w-6", isDark ? "text-white" : "text-stone-700")} />
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className={cn("text-xs uppercase tracking-[0.18em]", isDark ? "text-white/40" : "text-stone-500")}>
                    {angle.label}
                  </p>
                  <p className={cn("mt-1 text-sm font-medium", isDark ? "text-white/85" : "text-stone-700")}>
                    {selected ? "Primary view" : image ? "Uploaded" : "Pending"}
                  </p>
                </div>
                <div
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    image ? "bg-emerald-500" : selected ? (isDark ? "bg-white" : "bg-stone-700") : isDark ? "bg-white/25" : "bg-stone-300",
                  )}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div
        className={cn(
          "absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em]",
          isDark ? "bg-white/8 text-white/55" : "bg-white/75 text-stone-600",
        )}
      >
        Photo intake set
      </div>
    </div>
  );
}
