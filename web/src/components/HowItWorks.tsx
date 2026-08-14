const steps = [
  {
    step: "01",
    title: "Deploy the lightweight agent",
    description:
      "Roll out our agent to company devices in minutes via your existing device management workflow.",
  },
  {
    step: "02",
    title: "Choose your package",
    description:
      "Start with asset & activity visibility, then layer on security monitoring and enterprise controls as you grow.",
  },
  {
    step: "03",
    title: "Monitor from one dashboard",
    description:
      "Your team gets a single, real-time view of inventory, activity, security events and compliance status.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-white/5 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">How it works</h2>
          <p className="mt-4 text-slate-400">
            Up and running in days, not months — with your IT team in full control.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="relative">
              <span className="text-4xl font-bold text-emerald-500/30">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
