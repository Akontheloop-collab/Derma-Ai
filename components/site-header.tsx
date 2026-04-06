"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/data";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  variant?: "light" | "dark";
};

export function SiteHeader({ variant = "light" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = variant === "dark";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="sticky top-0 z-50 mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div
        className={cn(
          "rounded-[28px] px-4 py-3 sm:rounded-full sm:px-5",
          isDark
            ? "border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "glass-panel hairline shadow-soft",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium uppercase tracking-[0.18em]",
              isDark ? "text-white" : "text-stone-950",
            )}
          >
            DermaAI
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors duration-200",
                    isDark
                      ? active
                        ? "bg-white/[0.08] text-white"
                        : "text-white/60 hover:text-white"
                      : active
                        ? "bg-stone-950 text-white"
                        : "text-stone-600 hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/analysis"
              className={cn(
                "hidden rounded-full px-4 py-2 text-sm transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex",
                isDark ? "bg-white text-black" : "bg-ink text-white",
              )}
            >
              Start Analysis
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden",
                isDark ? "border-white/10 bg-white/[0.04] text-white" : "border-black/10 bg-white text-black",
              )}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="mt-4 border-t border-white/10 pt-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm transition-colors duration-200",
                      isDark
                        ? active
                          ? "bg-white/[0.08] text-white"
                          : "bg-black/20 text-white/70"
                        : active
                          ? "bg-stone-950 text-white"
                          : "bg-white text-stone-700",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/analysis"
              className={cn(
                "mt-4 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm transition-transform duration-200 hover:-translate-y-0.5",
                isDark ? "bg-white text-black" : "bg-ink text-white",
              )}
            >
              Start Analysis
            </Link>
          </div>
        ) : null}
      </div>
    </motion.header>
  );
}
