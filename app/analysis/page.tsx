import { ScanWorkflow } from "@/components/scan-workflow";
import { SiteHeader } from "@/components/site-header";

export default function AnalysisPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_20%_20%,rgba(117,117,117,0.12),transparent_28%),linear-gradient(180deg,#050505_0%,#0b0b0b_100%)]" />
      <div className="relative">
        <SiteHeader variant="dark" />
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">Photo analysis</p>
            <h1 className="mt-5 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Upload clear face photos and generate results instantly.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">
              Add a front image and optionally both side profiles. DermaAI uses the uploaded set to generate your skin summary, tone guidance, and routine recommendations without relying on browser camera behavior.
            </p>
          </div>
          <ScanWorkflow />
        </section>
        <div className="mx-auto max-w-7xl px-6 pb-10 text-sm text-white/40 lg:px-8">
          This is not a medical diagnosis tool. For educational purposes only.
        </div>
      </div>
    </main>
  );
}
