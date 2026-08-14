import Link from "next/link";
import { packages } from "@/lib/packages";

export default function Pricing() {
  return (
    <section id="packages" className="border-t border-white/5 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Packages that grow with you
          </h2>
          <p className="mt-4 text-slate-400">
            Every package builds on the previous one — start small, upgrade whenever you need
            more coverage.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col rounded-3xl border p-8 ${
                pkg.highlighted
                  ? "border-emerald-500/50 bg-emerald-500/[0.06] shadow-[0_0_40px_-15px_rgba(16,185,129,0.5)]"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {pkg.highlighted && (
                <span className="mb-4 inline-block w-fit rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                  Most popular
                </span>
              )}

              <h3 className="text-xl font-semibold text-white">{pkg.name}</h3>
              <p className="mt-1 text-sm text-emerald-300">{pkg.tagline}</p>
              <p className="mt-3 text-sm text-slate-400">{pkg.audience}</p>

              <p className="mt-6 text-2xl font-semibold text-white">{pkg.priceLabel}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="#contact"
                  className={`rounded-full px-6 py-3 text-center text-sm font-semibold transition ${
                    pkg.highlighted
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "border border-white/15 text-slate-100 hover:border-white/30 hover:bg-white/5"
                  }`}
                >
                  {pkg.cta}
                </a>
                <Link
                  href={`/packages/${pkg.id}`}
                  className="text-center text-sm text-slate-400 underline-offset-4 hover:text-white hover:underline"
                >
                  View full details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
