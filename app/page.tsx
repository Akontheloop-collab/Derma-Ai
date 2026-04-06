import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { FaceScan } from "@/components/face-scan";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { features, testimonials } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.06),transparent_30%),linear-gradient(180deg,#050505_0%,#0a0a0b_100%)]" />
      <div className="relative">
        <SiteHeader variant="dark" />

        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/55">
              AI dermatology interface
            </div>
            <h1 className="mt-8 max-w-4xl text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Understand Your Skin with AI Precision
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-white/64">
              Analyze, improve, and personalize your skincare using advanced AI calibrated for clarity, confidence, and premium everyday guidance.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/analysis"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-200 hover:-translate-y-0.5"
              >
                Start Analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/results"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm text-white/80 transition-colors duration-200 hover:bg-white/[0.08]"
              >
                Explore Demo Results
              </Link>
            </div>
            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Scans processed", value: "120K+" },
                { label: "Avg. routine adherence", value: "91%" },
                { label: "Confidence uplift", value: "4.8/5" },
              ].map((item) => (
                <div key={item.label} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-2xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-white/50">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <FaceScan />
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">Core capabilities</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white">
              Scientific guidance in a high-contrast product shell
            </h2>
            <p className="mt-4 text-balance text-base leading-7 text-white/58">
              The product language is darker, sharper, and more technical, while the experience stays calm and readable.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="min-h-[220px] rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                    <Icon className="h-5 w-5 text-white/85" />
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">Upload-first flow</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Clear photos in, skin insights out</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/45">
                  Photo analysis
                </div>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  {
                    icon: Zap,
                    title: "Reliable intake",
                    body: "A clean upload workflow avoids fragile browser camera behavior and keeps analysis predictable.",
                  },
                  {
                    icon: Sparkles,
                    title: "1 to 3 photos",
                    body: "Start with one front-facing image and add side profiles whenever you want better context.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Instant handoff",
                    body: "Once the images are added, DermaAI generates results immediately without extra setup.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                      <Icon className="h-5 w-5 text-white/80" />
                      <h3 className="mt-5 text-lg font-medium text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-white/55">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="space-y-6">
              {[
                {
                  title: "Sharper system feel",
                  body: "The landing experience now matches the dark analysis flow so the product feels consistent from first impression to uploaded results.",
                },
                {
                  title: "More dependable analysis",
                  body: "The intake now centers around controlled uploads, which removes the browser-specific camera instability from the core experience.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">Design note</p>
                  <h3 className="mt-5 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">Trusted by builders</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white">
              Premium credibility without soft, generic visuals
            </h2>
            <p className="mt-4 text-balance text-base leading-7 text-white/58">
              The darker system keeps DermaAI feeling technical, calm, and consistent across upload, results, recommendations, and tracking.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6">
                <p className="text-base leading-8 text-white/78">“{testimonial.quote}”</p>
                <div className="mt-8">
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-sm text-white/45">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Footer variant="dark" />
      </div>
    </main>
  );
}
