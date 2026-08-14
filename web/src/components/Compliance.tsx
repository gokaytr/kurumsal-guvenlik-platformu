const points = [
  {
    title: "Written authorization required",
    description:
      "Deployment to a company's devices only happens after a signed agreement and with full IT department awareness.",
  },
  {
    title: "KVKK / GDPR-aligned practices",
    description:
      "Data collection is scoped, documented, and retained according to a clear data retention & deletion policy.",
  },
  {
    title: "Employee transparency",
    description:
      "Templates for disclosure notices and consent records help you stay transparent with your employees.",
  },
];

export default function Compliance() {
  return (
    <section id="compliance" className="border-t border-white/5 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Built with compliance in mind
          </h2>
          <p className="mt-4 text-slate-400">
            Security tooling should never come at the cost of trust or legal exposure.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {points.map((point) => (
            <div key={point.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-semibold text-white">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
