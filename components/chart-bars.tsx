type ChartBarsProps = {
  data: Array<{ label: string; score: number; value: string; confidence?: number }>;
  variant?: "light" | "dark";
};

export function ChartBars({ data, variant = "light" }: ChartBarsProps) {
  const isDark = variant === "dark";

  return (
    <div className="space-y-5">
      {data.map((item) => (
        <div key={item.label}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <div>
              <span className={isDark ? "text-white/55" : "text-stone-600"}>{item.label}</span>
              {item.confidence !== undefined ? (
                <span className={`ml-3 text-xs ${isDark ? "text-white/35" : "text-stone-500"}`}>Conf. {item.confidence}%</span>
              ) : null}
            </div>
            <span className={`font-medium ${isDark ? "text-white" : "text-ink"}`}>{item.value}</span>
          </div>
          <div className={`h-2 rounded-full ${isDark ? "bg-white/10" : "bg-stone-200/60"}`}>
            <div
              className={`h-2 rounded-full ${isDark ? "bg-gradient-to-r from-white/90 to-white/35" : "bg-gradient-to-r from-[#d8c2aa] to-[#8c6f57]"}`}
              style={{ width: `${item.score}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
