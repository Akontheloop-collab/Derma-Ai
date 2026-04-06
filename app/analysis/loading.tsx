export default function Loading() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-5xl animate-pulse">
        <div className="mx-auto h-4 w-28 rounded-full bg-white/10" />
        <div className="mx-auto mt-6 h-14 max-w-2xl rounded-[24px] bg-white/10" />
        <div className="mx-auto mt-4 h-6 max-w-xl rounded-full bg-white/5" />
        <div className="mt-14 rounded-[40px] border border-white/10 bg-white/[0.04] p-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="h-[360px] rounded-[32px] bg-white/5" />
            <div className="space-y-5">
              <div className="h-[180px] rounded-[28px] bg-white/5" />
              <div className="h-[120px] rounded-[28px] bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
