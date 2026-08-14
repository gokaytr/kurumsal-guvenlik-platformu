export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/5 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.05] p-10 text-center sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          See Shield SaaS on your own devices
        </h2>
        <p className="mt-4 text-slate-400">
          Tell us about your company and we&apos;ll set up a walkthrough tailored to your
          security priorities.
        </p>

        {/*
          NOT: Bu form şu an gönderim mantığına bağlı değil (statik).
          İlerleyen fazda bir API route veya form servisi (Resend, Formspree vb.) bağlanacak.
        */}
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@company.com"
            className="w-full flex-1 rounded-full border border-white/15 bg-slate-900 px-5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Request a demo
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500">
          Or email us directly at{" "}
          <a href="mailto:hello@shieldsaas.com" className="text-emerald-300 underline">
            hello@shieldsaas.com
          </a>
        </p>
      </div>
    </section>
  );
}
