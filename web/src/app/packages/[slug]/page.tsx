import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { packages, getPackageById } from "@/lib/packages";

// Build-time static params for each package tier (starter, security, enterprise)
export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.id }));
}

// Next.js 15+/16: route `params` are async (a Promise) and must be awaited.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageById(slug);
  if (!pkg) return {};

  return {
    title: `${pkg.name} Package | Shield SaaS`,
    description: pkg.summary,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageById(slug);
  if (!pkg) notFound();

  const currentIndex = packages.findIndex((p) => p.id === pkg.id);
  const otherPackages = packages.filter((p) => p.id !== pkg.id);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-white/5 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/packages"
              className="text-sm text-emerald-300 hover:underline"
            >
              ← All packages
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">
                {pkg.name}
              </h1>
              {pkg.highlighted && (
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                  Most popular
                </span>
              )}
            </div>

            <p className="mt-2 text-lg text-emerald-300">{pkg.tagline}</p>
            <p className="mt-6 max-w-2xl text-slate-400">{pkg.summary}</p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="w-full rounded-full bg-emerald-500 px-8 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 sm:w-auto"
              >
                {pkg.cta}
              </a>
              <span className="text-sm text-slate-500">{pkg.priceLabel}</span>
            </div>
          </div>
        </section>

        {/* Ideal for */}
        <section className="border-b border-white/5 bg-white/[0.02] px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-xl font-semibold text-white">Ideal for</h2>
            <ul className="mt-6 space-y-3">
              {pkg.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-300">
                  <span className="mt-0.5 text-emerald-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Feature groups */}
        <section className="border-b border-white/5 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-xl font-semibold text-white">
              What&apos;s included
            </h2>

            <div className="mt-8 space-y-8">
              {pkg.featureGroups.map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
                    {group.category}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-slate-300"
                      >
                        <span className="mt-0.5 text-emerald-400">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-white/5 bg-white/[0.02] px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-xl font-semibold text-white">
              Frequently asked questions
            </h2>
            <div className="mt-8 space-y-6">
              {pkg.faq.map((item) => (
                <div key={item.question}>
                  <h3 className="font-medium text-white">{item.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-links to other tiers */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-xl font-semibold text-white">
              {currentIndex < packages.length - 1
                ? "Looking for more coverage?"
                : "Explore other packages"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherPackages.map((other) => (
                <Link
                  key={other.id}
                  href={`/packages/${other.id}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-500/30 hover:bg-white/[0.06]"
                >
                  <h3 className="font-semibold text-white">{other.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{other.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
