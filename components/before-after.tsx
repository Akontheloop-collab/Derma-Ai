"use client";

import { motion } from "framer-motion";

export function BeforeAfter() {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[#efe5d9] p-3 shadow-float">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="relative min-h-[320px] rounded-[22px] bg-gradient-to-b from-[#e7cbb1] to-[#d8b296]">
          <div className="absolute left-4 top-4 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-stone-700">
            Week 1
          </div>
          <div className="absolute inset-x-10 top-14 h-[220px] rounded-[80px] bg-[#d3ab8f]" />
          <div className="absolute left-[38%] top-[110px] h-3 w-3 rounded-full bg-[#815847]" />
          <div className="absolute right-[38%] top-[110px] h-3 w-3 rounded-full bg-[#815847]" />
          <div className="absolute left-[35%] top-[150px] h-2 w-2 rounded-full bg-[#a24f4f]" />
          <div className="absolute left-[41%] top-[168px] h-2 w-2 rounded-full bg-[#a24f4f]" />
          <div className="absolute left-[57%] top-[162px] h-2 w-2 rounded-full bg-[#a24f4f]" />
        </div>
        <div className="relative min-h-[320px] rounded-[22px] bg-gradient-to-b from-[#e7d1bd] to-[#dcb79f]">
          <div className="absolute left-4 top-4 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-stone-700">
            Week 8
          </div>
          <div className="absolute inset-x-10 top-14 h-[220px] rounded-[80px] bg-[#d7b295]" />
          <div className="absolute left-[38%] top-[110px] h-3 w-3 rounded-full bg-[#815847]" />
          <div className="absolute right-[38%] top-[110px] h-3 w-3 rounded-full bg-[#815847]" />
        </div>
      </div>
      <motion.div
        initial={{ x: "15%" }}
        animate={{ x: ["15%", "85%", "15%"] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-6 top-6 w-px bg-white/80 shadow-[0_0_40px_rgba(255,255,255,0.8)]"
      />
    </div>
  );
}
