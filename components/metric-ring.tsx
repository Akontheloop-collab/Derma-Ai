"use client";

import { motion } from "framer-motion";

type MetricRingProps = {
  value: number;
  label: string;
  tone?: "warm" | "neutral";
  variant?: "light" | "dark";
};

export function MetricRing({ value, label, tone = "neutral", variant = "light" }: MetricRingProps) {
  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference - (value / 100) * circumference;
  const isDark = variant === "dark";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-32 w-32 items-center justify-center">
        <svg className="-rotate-90" width="132" height="132" viewBox="0 0 132 132">
          <circle
            cx="66"
            cy="66"
            r="52"
            fill="none"
            stroke={isDark ? "rgba(255,255,255,0.12)" : "rgba(23,23,23,0.08)"}
            strokeWidth="10"
          />
          <motion.circle
            cx="66"
            cy="66"
            r="52"
            fill="none"
            stroke={tone === "warm" ? (isDark ? "#f1d3b4" : "#b08968") : isDark ? "#f5f5f4" : "#57534e"}
            strokeLinecap="round"
            strokeWidth="10"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute text-center">
          <div className={`text-3xl font-semibold ${isDark ? "text-white" : ""}`}>{value}</div>
          <div className={`text-xs uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-stone-500"}`}>Score</div>
        </div>
      </div>
      <p className={`text-sm ${isDark ? "text-white/55" : "text-stone-600"}`}>{label}</p>
    </div>
  );
}
