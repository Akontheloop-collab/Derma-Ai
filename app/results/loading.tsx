export default function Loading() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-4 w-32 rounded-full bg-white/10" />
        <div className="mt-6 h-14 max-w-3xl rounded-[24px] bg-white/10" />
        <div className="mt-12 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="h-[460px] rounded-[40px] border border-white/10 bg-white/[0.04]" />
          <div className="grid gap-6">
            <div className="h-[180px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
            <div className="h-[250px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          <div className="h-[220px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
          <div className="h-[320px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
          <div className="h-[420px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
          <div className="h-[320px] rounded-[32px] border border-white/10 bg-white/[0.04]" />
        </div>
      </div>
    </main>
  );
}
