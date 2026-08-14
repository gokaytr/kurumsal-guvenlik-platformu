export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-24">
      {/* Arka plan gradyanı — sade ve kurumsal bir görünüm için */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_-20%,rgba(16,185,129,0.18),transparent_60%)]"
      />

      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
          One platform for asset, activity & security visibility
        </span>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Corporate security &amp; IT operations,
          <br className="hidden sm:block" />
          <span className="text-emerald-400"> in a single dashboard</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Shield SaaS gives your company real-time visibility into every device, user
          activity, network connection and security event — without duct-taping
          together five different tools.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-emerald-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
          >
            Request a demo
          </a>
          <a
            href="#packages"
            className="w-full rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/5 sm:w-auto"
          >
            View packages
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Deployed with your company&apos;s written authorization &amp; IT department oversight.
        </p>
      </div>
    </section>
  );
}
