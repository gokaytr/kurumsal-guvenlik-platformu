import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { packages } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Packages & Pricing | Shield SaaS",
  description:
    "Compare the Starter, Security and Enterprise packages of the Shield SaaS corporate security platform.",
};

// Every feature group category that appears across all tiers, in display order.
// Kullanılan tüm kategori başlıklarını sırayla topluyoruz (karşılaştırma tablosu için).
const allCategories = Array.from(
  new Set(packages.flatMap((pkg) => pkg.featureGroups.map((g) => g.category)))
);

export default function PackagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="border-b border-white/5 px-6 py-20 text-center">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Packages & pricing
            </h1>
            <p className="mt-4 text-slate-400">
              Every package builds on the previous one. Start with visibility, add
              threat detection, then round it out with compliance and continuity.
            </p>
          </div>
        </section>

        {/* Kart görünümü */}
        <section className="border-b border-white/5 px-6 py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-8 ${
                  pkg.highlighted
                    ? "border-emerald-500/50 bg-emerald-500/[0.06]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                {pkg.highlighted && (
                  <span className="mb-4 inline-block w-fit rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                    Most popular
                  </span>
                )}
                <h2 className="text-xl font-semibold text-white">{pkg.name}</h2>
                <p className="mt-1 text-sm text-emerald-300">{pkg.tagline}</p>
                <p className="mt-3 text-sm text-slate-400">{pkg.audience}</p>

                <Link
                  href={`/packages/${pkg.id}`}
                  className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-semibold transition ${
                    pkg.highlighted
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "border border-white/15 text-slate-100 hover:border-white/30 hover:bg-white/5"
                  }`}
                >
                  View full details
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Karşılaştırma tablosu */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl overflow-x-auto">
            <h2 className="mb-8 text-center text-2xl font-semibold text-white">
              Feature comparison
            </h2>
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-3 pr-4 font-medium">Category</th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} className="py-3 px-4 font-medium text-white">
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allCategories.map((category) => (
                  <tr key={category} className="border-b border-white/5">
                    <td className="py-3 pr-4 text-slate-300">{category}</td>
                    {packages.map((pkg) => {
                      const hasCategory = pkg.featureGroups.some(
                        (g) => g.category === category
                      );
                      return (
                        <td key={pkg.id} className="py-3 px-4">
                          {hasCategory ? (
                            <span className="text-emerald-400">✓ Included</span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
