import Link from "next/link";
import Button from "@/components/ui/Button";

const checkPoints = [
  "Firewall, Wi-Fi & remote access exposure",
  "User accounts, MFA & backup restore readiness",
  "Email settings & device update gaps",
  "Prioritised plain-English report + 1-hour review",
];

const proof = [
  { value: "9.1M", label: "flows inspected" },
  { value: "107,541", label: "unwanted/high-risk requests blocked" },
  { value: "100+", label: "devices uncovered" },
];

export default function SecurityLeadMagnet() {
  return (
    <section
      aria-labelledby="office-check-heading"
      className="bg-navy-900 border-y border-white/10 py-14 lg:py-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-dots opacity-35" aria-hidden="true" />
      <div className="relative container-xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Offer copy */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-crimson-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-400" />
            For 20–100 user offices
          </p>
          <h2
            id="office-check-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight text-balance mb-4"
          >
            Start with a 1-week Office Security Check.
          </h2>
          <p className="text-white/65 text-base lg:text-lg leading-relaxed max-w-2xl mb-6">
            Before buying new hardware or upgrading your internet line, see what is actually on your network — and where client data, banking sessions or backups are exposed. Fee credited if you start Kavach Managed within 30 days.
          </p>

          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-8">
            {checkPoints.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                <svg
                  className="w-4 h-4 text-crimson-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Button href="/contact?interest=cybersecurity" variant="crimson" size="md">
              Book a Free 20-Minute Call →
            </Button>
            <Button href="/solutions/cybersecurity" variant="ghost-light" size="md">
              See what we check
            </Button>
          </div>
          <p className="text-xs text-white/40 mt-3">
            Written quote shared after the call. We are not CERT-In empanelled.
          </p>
        </div>

        {/* Right: Proof card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/12 bg-white/5 backdrop-blur-sm p-6 lg:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">
              Oct 2026 live Kavach pilot · 40–50 user office
            </p>
            <div className="divide-y divide-white/10">
              {proof.map((p) => (
                <div key={p.label} className="py-3 first:pt-0 flex items-baseline justify-between gap-4">
                  <span className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums">
                    {p.value}
                  </span>
                  <span className="text-xs sm:text-sm text-white/65 text-right">{p.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/55 mt-4 pt-4 border-t border-white/10 leading-relaxed">
              Plus 69.3 GB of recreational video streaming uncovered competing with ERP and office work — including 122.8 GB on a single personal smartphone.
            </p>
            <Link
              href="/case-studies/kavach-office-firewall-pilot"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-400 hover:text-crimson-300 transition-colors"
            >
              Read the Kavach pilot case study →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
