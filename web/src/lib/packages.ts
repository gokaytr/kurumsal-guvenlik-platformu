// Paket tanımları — pazarlama sitesindeki fiyatlandırma kartları ve detay sayfaları
// burada tek yerden yönetilir.
// (Package definitions — single source of truth for pricing cards + detail pages.)

export type FeatureGroup = {
  category: string;
  items: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PackageTier = {
  id: "starter" | "security" | "enterprise";
  name: string;
  tagline: string;
  audience: string;
  priceLabel: string;
  highlighted?: boolean;
  features: string[]; // short list shown on the pricing card
  cta: string;

  // Detail-page-only content
  summary: string;
  idealFor: string[];
  featureGroups: FeatureGroup[];
  faq: FaqItem[];
};

export const packages: PackageTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Asset visibility & activity insight",
    audience: "Small and mid-sized teams getting started with IT visibility",
    priceLabel: "Contact for pricing",
    features: [
      "Real-time device & software inventory",
      "Running process and network connection visibility",
      "USB device tracking",
      "Activity & productivity summaries",
      "Centralized fleet dashboard",
    ],
    cta: "Talk to sales",
    summary:
      "Starter gives your IT team a real-time, single source of truth for every device in the company — what's installed, what's running, and how it's being used — without deploying anything heavier than a lightweight agent.",
    idealFor: [
      "Companies with 10–200 devices that have no centralized inventory today",
      "IT teams tracking software licenses and hardware manually in spreadsheets",
      "Organizations that want a baseline before adding security controls",
    ],
    featureGroups: [
      {
        category: "Asset inventory",
        items: [
          "Automatic hardware inventory (model, serial, CPU, memory)",
          "Installed software list per device, updated continuously",
          "License and version tracking across the fleet",
        ],
      },
      {
        category: "Visibility",
        items: [
          "Live process and running-application visibility",
          "Outbound network connection visibility per process",
          "Logged-in user and session tracking",
        ],
      },
      {
        category: "Activity insight",
        items: [
          "Active vs. idle time summaries per device",
          "Aggregated productivity trends (never keystroke-level)",
          "Configurable reporting interval",
        ],
      },
      {
        category: "Data loss basics",
        items: ["USB device connect/disconnect tracking across the fleet"],
      },
    ],
    faq: [
      {
        question: "Does this monitor what employees type?",
        answer:
          "No. Starter reports aggregated active/idle minutes, not keystrokes or screen content.",
      },
      {
        question: "How is the agent deployed?",
        answer:
          "Via your existing device management workflow (MDM, GPO, or manual installer) — typically rolled out in a single afternoon for a small fleet.",
      },
      {
        question: "Can we upgrade later without reinstalling anything?",
        answer:
          "Yes. Security and Enterprise packages build on the same agent — upgrading only unlocks new modules, no migration needed.",
      },
    ],
  },
  {
    id: "security",
    name: "Security",
    tagline: "Starter + threat detection & network monitoring",
    audience: "Companies that prioritize data security and breach prevention",
    priceLabel: "Contact for pricing",
    highlighted: true,
    features: [
      "Everything in Starter",
      "File integrity & malware detection",
      "USB policy enforcement (allow/block lists)",
      "Network traffic analysis & anomaly alerts",
      "Centralized security event log",
    ],
    cta: "Talk to sales",
    summary:
      "Security adds real threat detection on top of Starter's visibility: file integrity monitoring, malware detection, enforceable USB policy, and network anomaly alerts — all surfaced in one event log instead of five different consoles.",
    idealFor: [
      "Companies handling customer or financial data that need breach prevention",
      "Organizations that have experienced (or want to prevent) data exfiltration via USB or email",
      "Teams that need an audit trail of security events for internal review",
    ],
    featureGroups: [
      {
        category: "Everything in Starter",
        items: ["Asset inventory, activity insight and USB tracking included"],
      },
      {
        category: "Threat detection",
        items: [
          "File integrity monitoring on sensitive directories",
          "Malware and suspicious-process detection",
          "Centralized, searchable security event log",
        ],
      },
      {
        category: "Data loss prevention",
        items: [
          "USB allow/block policy enforcement, per device or group",
          "Alerting on unauthorized removable media use",
        ],
      },
      {
        category: "Network monitoring",
        items: [
          "Full network traffic analysis at the perimeter",
          "Anomaly detection and alerting on unusual connections",
        ],
      },
    ],
    faq: [
      {
        question: "Does this replace our existing antivirus?",
        answer:
          "It complements it. Security focuses on file integrity, USB policy and network anomalies — it's designed to sit alongside endpoint antivirus, not replace it.",
      },
      {
        question: "How fast are alerts delivered?",
        answer:
          "Security events land in the centralized log in near real time, with configurable notification channels for your IT/security team.",
      },
      {
        question: "Do USB policies apply per device or company-wide?",
        answer:
          "Both — you can set a company-wide default policy and override it per device group as needed.",
      },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Security + compliance, awareness & continuity",
    audience: "Organizations that need end-to-end IT security & operations",
    priceLabel: "Contact for pricing",
    features: [
      "Everything in Security",
      "Phishing simulation & awareness training",
      "Full IT asset & lifecycle management",
      "Uptime & service outage monitoring",
      "Automated encrypted backups",
      "Priority onboarding & support",
    ],
    cta: "Talk to sales",
    summary:
      "Enterprise is the end-to-end package: everything in Security, plus employee awareness training, full asset lifecycle management, uptime monitoring and automated encrypted backups — so security, compliance and continuity live in one platform.",
    idealFor: [
      "Organizations that need to demonstrate security & compliance posture to auditors or partners",
      "Companies running (or planning) regular phishing awareness programs",
      "Teams that want backup and uptime monitoring consolidated with their security stack",
    ],
    featureGroups: [
      {
        category: "Everything in Security",
        items: ["Threat detection, DLP and network monitoring included"],
      },
      {
        category: "Awareness & compliance",
        items: [
          "Scheduled phishing simulation campaigns with per-employee results",
          "Awareness training assignment and completion tracking",
          "Disclosure notice & consent record templates (KVKK/GDPR-aligned)",
        ],
      },
      {
        category: "IT asset lifecycle",
        items: [
          "Ownership, warranty and lifecycle status per asset",
          "Full IT asset management synced with live inventory data",
        ],
      },
      {
        category: "Continuity",
        items: [
          "Uptime and service outage monitoring with instant alerts",
          "Scheduled, encrypted automated backups",
          "Straightforward restore workflows",
        ],
      },
      {
        category: "Support",
        items: [
          "Priority onboarding with a dedicated setup session",
          "Priority support response times",
        ],
      },
    ],
    faq: [
      {
        question: "Can we run phishing simulations without IT approving every campaign?",
        answer:
          "Campaigns are scheduled and reviewed by your security admin before sending — full control stays with your team.",
      },
      {
        question: "Where are backups stored?",
        answer:
          "Backups are encrypted before leaving the device and stored per your configured destination — we'll walk through storage options during onboarding.",
      },
      {
        question: "Is this suitable for a company with strict audit requirements?",
        answer:
          "Yes — the compliance templates and event logs are designed to support internal and external audit evidence, though we recommend involving legal counsel for sector-specific requirements.",
      },
    ],
  },
];

export function getPackageById(id: string) {
  return packages.find((pkg) => pkg.id === id);
}
