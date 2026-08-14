import type { Metadata } from "next";
import "./globals.css";

// Site-wide metadata (SEO) — used by every page unless overridden
export const metadata: Metadata = {
  title: "Shield SaaS | Corporate Data Security & IT Operations Platform",
  description:
    "Shield SaaS is a corporate security platform that unifies asset inventory, activity monitoring, threat detection, phishing simulations and backup automation in a single dashboard.",
  keywords: [
    "corporate security platform",
    "SaaS security",
    "endpoint monitoring",
    "data loss prevention",
    "phishing simulation",
    "IT asset inventory",
  ],
  openGraph: {
    title: "Shield SaaS | Corporate Data Security & IT Operations Platform",
    description:
      "Unify asset inventory, activity monitoring, threat detection, phishing simulations and backup automation in a single dashboard.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
