import { cn } from "@/lib/utils";

type UiCardProps = {
  className?: string;
  children: React.ReactNode;
};

export function UiCard({ className, children }: UiCardProps) {
  return (
    <div
      className={cn(
        "rounded-4xl border border-white/10 bg-white/[0.04] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.35)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
