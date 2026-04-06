import { Footer } from "@/components/footer";
import { ResultsDashboard } from "@/components/results-dashboard";
import { SiteHeader } from "@/components/site-header";

export default function ResultsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent_28%),linear-gradient(180deg,#050505_0%,#0a0a0b_100%)]" />
      <div className="relative">
        <SiteHeader variant="dark" />
        <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-white/45">Results dashboard</p>
              <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Your skin intelligence summary.
              </h1>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/60">
              A single view of tone, visible conditions, priority ingredients, and recovery-oriented routine guidance.
            </p>
          </div>
          <ResultsDashboard />
        </section>
        <Footer variant="dark" />
      </div>
    </main>
  );
}
