import { Footer } from "@/components/footer";
import { RecommendationsDashboard } from "@/components/recommendations-dashboard";
import { SiteHeader } from "@/components/site-header";

export default function RecommendationsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] pb-8 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.06),transparent_28%),linear-gradient(180deg,#050505_0%,#0a0a0b_100%)]" />
      <div className="relative">
      <SiteHeader variant="dark" />
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-white/45">Recommendations</p>
            <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Ingredient-led guidance, not store-like clutter.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-white/60">
            The page emphasizes what your skin needs first, then pairs those needs with product direction in a quiet, premium layout.
          </p>
        </div>

        <RecommendationsDashboard />
      </section>
      <Footer variant="dark" />
      </div>
    </main>
  );
}
