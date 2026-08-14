// Paket tanımları — pazarlama sitesindeki fiyatlandırma kartları burada tek yerden yönetilir.
// (Package definitions — single source of truth for the pricing cards on the marketing site.)

export type PackageTier = {
  id: "starter" | "security" | "enterprise";
  name: string;
  tagline: string;
  audience: string;
  priceLabel: string;
  highlighted?: boolean;
  features: string[];
  cta: string;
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
  },
];
