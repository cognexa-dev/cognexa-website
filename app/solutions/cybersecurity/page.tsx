import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";

const BASE = "https://cognexa.in";
const WA_NUMBER = "919898931509";
const WA_HREF = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hi Cognexa, I'd like to talk about an Office Security Check or Kavach managed firewall for our office."
)}`;

export const metadata: Metadata = {
  title: "Office & Enterprise Cybersecurity — Surakshitam & Kavach",
  description:
    "Practical cybersecurity for 20–100 user offices in India: a one-week Office Security Check, Kavach managed firewall, vulnerability scanning, and honest reporting.",
  alternates: { canonical: `${BASE}/solutions/cybersecurity` },
  openGraph: {
    title: "Office & Enterprise Cybersecurity | Cognexa Technologies",
    description:
      "Start with a free 20-minute call or a one-week Office Security Check. Powered by the Surakshitam suite and Kavach managed firewall.",
    url: `${BASE}/solutions/cybersecurity`,
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${BASE}/solutions/cybersecurity#service`,
      name: "Office & Enterprise Cybersecurity",
      provider: { "@id": `${BASE}/#organization` },
      serviceType: "Managed Firewall and Office Security Review",
      areaServed: "IN",
      url: `${BASE}/solutions/cybersecurity`,
      description:
        "One-week Office Security Check, Kavach managed firewall, vulnerability scanning (Durg), and penetration testing (Shastra) for Indian businesses.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${BASE}/solutions/cybersecurity` },
      ],
    },
  ],
};

const proofMetrics = [
  { value: "9.1M", label: "Network flows inspected", note: "Oct 2026 live pilot audit" },
  { value: "107,541", label: "Unwanted & high-risk requests blocked", note: "Ads, trackers, explicit & 233 malware/phishing" },
  { value: "11,135/day", label: "Inbound probes dropped", note: "Unsolicited scans stopped at gateway" },
  { value: "100+", label: "Devices uncovered", note: "Across a 40–50 user office" },
];

const checkItems = [
  "Firewall and router rules, exposed ports and dual-ISP failover behavior",
  "Office Wi-Fi separation (staff PCs, personal phones, guests and printers/CCTV)",
  "Remote access setup for staff working from home or client sites",
  "User accounts, shared passwords and multi-factor login (MFA) gaps",
  "Backup status — and whether restores are actually tested",
  "Email security settings (spoofing/phishing protection basics) and OS updates",
];

const goodFit = [
  {
    title: "CA firms & financial advisors",
    detail: "Protect client tax filings, GST/banking sessions and sensitive spreadsheets on shared office Wi-Fi.",
  },
  {
    title: "Manufacturers & exporters",
    detail: "Separate CAD/design files, ERP access and office PCs from uncontrolled personal mobile phones.",
  },
  {
    title: "Offices with 20–100 users",
    detail: "Practical perimeter security and plain-English reporting when you do not have a full-time security team.",
  },
  {
    title: "Dual-broadband setups",
    detail: "Make both paid internet lines work with session pinning so banking and ERP portals stay logged in.",
  },
];

const steps = [
  {
    step: "Step 01",
    tag: "Free · 20 min",
    title: "Discovery call",
    desc: "Tell us your user count, internet lines and biggest worry. We tell you honestly whether a security check or firewall makes sense right now.",
  },
  {
    step: "Step 02",
    tag: "1 week",
    title: "Office Security Check",
    desc: "A practical review of your firewall, Wi-Fi, remote access, accounts, backups, email and updates. You get a short prioritised report and a 1-hour review meeting. Fee credited if you start Kavach Managed within 30 days.",
  },
  {
    step: "Step 03",
    tag: "Ongoing",
    title: "Kavach Managed & targeted fixes",
    desc: "Managed office firewall, department web filtering, secure remote access, updates, health alerts and a monthly summary — plus separately quoted fixes for backups, MFA, Wi-Fi/CCTV separation or email security.",
  },
];

export default function CybersecurityPage() {
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      {/* Hero */}
      <div className="bg-navy-900 py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-50" />
        <div className="relative container-xl max-w-4xl">
          <p className="eyebrow-light mb-4">Cybersecurity · Built for 20–100 user offices</p>
          <h1 className="font-display font-bold text-4xl lg:text-5xl text-white text-balance mb-6 leading-tight">
            Practical office security — without the jargon or guesswork.
          </h1>
          <p className="text-white/70 text-lg lg:text-xl max-w-2xl mb-8 leading-relaxed">
            Your office holds client financial data, passwords and business records. We check where you are exposed, fix the gaps in priority order, and manage your firewall so problems surface before staff notice them.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button href="/contact?interest=cybersecurity" variant="crimson" size="lg">
              Book a Free 20-Minute Call →
            </Button>
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-white/25 text-white font-semibold text-base hover:bg-white/10 transition-colors"
            >
              WhatsApp us directly
            </a>
            <Button href="/case-studies/kavach-office-firewall-pilot" variant="ghost-light" size="lg">
              See live pilot proof
            </Button>
          </div>
        </div>
      </div>

      {/* Verified Kavach proof strip */}
      <section aria-label="Live pilot proof" className="bg-paper border-b border-slate-200/80">
        <div className="container-xl py-8 lg:py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              From our live Kavach pilot at Vashishtha Luxury Fashion Limited
            </p>
            <Link
              href="/case-studies/kavach-office-firewall-pilot"
              className="text-sm font-semibold text-crimson-600 hover:text-crimson-700"
            >
              Read full pilot case study →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {proofMetrics.map((m) => (
              <div key={m.label} className="lg:border-l-2 lg:border-slate-200 lg:pl-5">
                <p className="font-display font-bold text-3xl lg:text-4xl text-crimson-600 tabular-nums">{m.value}</p>
                <p className="text-sm font-semibold text-ink mt-1 leading-snug">{m.label}</p>
                <p className="text-xs text-muted mt-1">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One-week Office Security Check */}
      <section className="section-pad bg-white">
        <div className="container-xl grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Recommended starting point</p>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-ink mb-4 tracking-tight text-balance">
              One-week Office Security Check
            </h2>
            <p className="text-muted text-base leading-relaxed mb-6">
              Before buying new hardware or upgrading your internet plan, get a clear, honest picture of what is actually exposed in your office.
            </p>
            <p className="text-sm text-ink font-medium mb-6">
              You receive a short, prioritised report and a one-hour review meeting. If you start Kavach Managed within 30 days, the check fee is credited.
            </p>
            <Button href="/contact?interest=cybersecurity" variant="crimson" size="md">
              Request a Written Quote →
            </Button>
            <p className="text-xs text-muted mt-3">Quoted in writing after a free 20-minute call. Excludes GST.</p>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-paper p-6 lg:p-8">
            <h3 className="font-display font-bold text-lg text-ink mb-5">What we review in one week</h3>
            <ul className="space-y-3.5">
              {checkItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink leading-relaxed">
                  <svg className="w-5 h-5 text-crimson-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3-step engagement path */}
      <section className="py-16 lg:py-20 bg-paper border-y border-slate-200/70">
        <div className="container-xl">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow mb-3">How we work</p>
            <h2 className="font-display font-bold text-3xl text-ink tracking-tight">
              Three clear steps. No lock-in surprises.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-200/80 bg-white p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs font-bold text-muted uppercase">{s.step}</span>
                  <span className="tag bg-crimson-500/10 text-crimson-600 border border-crimson-500/20 text-[11px] py-0.5 px-2.5">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-ink mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Good fit + Honest scope */}
      <section className="section-pad bg-white">
        <div className="container-xl space-y-16">
          <div>
            <p className="eyebrow mb-3">Who it is built for</p>
            <h2 className="font-display font-bold text-3xl text-ink tracking-tight mb-8">
              Right-sized for growing Indian offices.
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {goodFit.map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200/80 bg-white p-5">
                  <h3 className="font-display font-bold text-base text-ink mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-paper p-6 lg:p-8 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display font-bold text-xl text-ink mb-2">Powered by the Surakshitam suite</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                Kavach (managed firewall) works alongside Durg (vulnerability scanning) and Shastra (penetration testing) inside our Surakshitam suite.
              </p>
              <Link href="/products/surakshitam" className="text-sm font-semibold text-crimson-600 hover:underline">
                Explore Surakshitam modules →
              </Link>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-ink mb-2">What we state plainly upfront</h3>
              <ul className="space-y-2 text-sm text-muted leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                  We are not CERT-In empanelled and do not issue empanelled audit certificates.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                  No single firewall or service can guarantee zero security incidents.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                  Hardware, setup and support hours are agreed in writing for each client.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-crimson-600 py-16 lg:py-20">
        <div className="container-xl text-center max-w-2xl">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white mb-4 text-balance">
            Find the gaps before they become downtime.
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Start with a free 20-minute call. No obligation, just clear next steps for your office.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button href="/contact?interest=cybersecurity" variant="secondary" size="lg">
              Book a Free 20-Minute Call →
            </Button>
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
