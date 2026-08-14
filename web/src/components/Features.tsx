const features = [
  {
    icon: "🖥️",
    title: "Asset & software inventory",
    description:
      "Automatic, always up-to-date inventory of every device, installed application and hardware spec across your company.",
  },
  {
    icon: "📊",
    title: "Activity & productivity insight",
    description:
      "Understand active vs. idle time trends across teams without invasive, keystroke-level surveillance.",
  },
  {
    icon: "🧩",
    title: "USB & data-loss controls",
    description:
      "Track every USB connection and enforce allow/block policies to prevent data exfiltration.",
  },
  {
    icon: "🕵️",
    title: "Threat & integrity monitoring",
    description:
      "Centralized log analysis, file integrity monitoring and malware detection surfaced in one alert feed.",
  },
  {
    icon: "🌐",
    title: "Network visibility",
    description:
      "See which processes talk to which destinations, and get notified of anomalous network behavior.",
  },
  {
    icon: "🎣",
    title: "Phishing simulation",
    description:
      "Run realistic phishing campaigns to measure and improve employee security awareness.",
  },
  {
    icon: "📦",
    title: "IT asset lifecycle",
    description:
      "Track ownership, warranty and lifecycle status of every asset alongside your security data.",
  },
  {
    icon: "💾",
    title: "Automated backups",
    description:
      "Scheduled, encrypted backups with straightforward restore workflows — no separate backup vendor needed.",
  },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-white/5 bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Everything your IT & security team needs
          </h2>
          <p className="mt-4 text-slate-400">
            Replace scattered point tools with one platform that grows with your company —
            from first hire to enterprise scale.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-500/30 hover:bg-white/[0.06]"
            >
              <div className="text-2xl">{feature.icon}</div>
              <h3 className="mt-4 font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
