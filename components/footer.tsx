import { cn } from "@/lib/utils";

type FooterProps = {
  variant?: "light" | "dark";
};

export function Footer({ variant = "light" }: FooterProps) {
  const isDark = variant === "dark";

  return (
    <footer className="mx-auto mt-24 max-w-7xl px-6 pb-12 lg:px-8">
      <div
        className={cn(
          "flex flex-col gap-5 rounded-[32px] px-6 py-8 md:flex-row md:items-center md:justify-between",
          isDark
            ? "border border-white/10 bg-white/[0.04] shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "glass-panel hairline shadow-soft",
        )}
      >
        <div>
          <p className={cn("text-sm font-medium uppercase tracking-[0.22em]", isDark ? "text-white/55" : "text-stone-500")}>
            DermaAI
          </p>
          <p className={cn("mt-2 max-w-xl text-sm leading-6", isDark ? "text-white/60" : "text-stone-600")}>
            This is not a medical diagnosis tool. For educational purposes only.
          </p>
        </div>
        <div className={cn("text-sm", isDark ? "text-white/45" : "text-stone-500")}>
          Personal Skin Intelligence Platform
        </div>
      </div>
    </footer>
  );
}
