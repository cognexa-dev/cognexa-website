import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { caseStudies as projects } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Projects built by the Cognexa team, described with the facts we can show.",
};

const caseStudies: {
  industry: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  outcomes: string[];
  href?: string;
}[] = [
  {
    industry: "Education Technology",
    tag: "Brainwave",
    tagColor: "bg-sapphire-500/10 text-sapphire-600 border-sapphire-500/20",
    title: "How we built Brainwave with Claude Code and BTLITC",
    description:
      "A live JEE and NEET assessment platform built by a two-person team with AI-assisted engineering, backed by a verified question bank of 113,900+ questions.",
    outcomes: ["113,900+ questions in production", "~1,000 disputed questions held for teacher review", "216+ commits by a two-person team"],
    href: "/case-studies/brainwave",
  },
  ...projects.map((p) => ({ ...p, href: `/case-studies/${p.slug}` })),
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-white">
      <div className="bg-navy-900 py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="relative container-xl max-w-3xl">
          <p className="eyebrow-light mb-4">Case Studies</p>
          <h1 className="font-display font-bold text-4xl lg:text-5xl text-white text-balance mb-5">
            See it in practice.
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Projects built by our team. We name clients only with their permission.
          </p>
        </div>
      </div>

      <section className="section-pad bg-white">
        <div className="container-xl">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((cs) => (
              <article
                key={cs.title}
                className="rounded-2xl border border-slate-100 bg-white p-8 hover:shadow-enterprise-lg hover:border-slate-200 transition-all"
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xs font-semibold text-muted border border-slate-200 rounded-full px-3 py-1">
                    {cs.industry}
                  </span>
                  <span className={`tag ${cs.tagColor} text-[11px]`}>{cs.tag}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-ink mb-4 text-balance leading-snug">
                  {cs.title}
                </h2>
                <p className="text-muted text-sm leading-relaxed mb-6">{cs.description}</p>
                <div className="space-y-2 mb-6">
                  {cs.outcomes.map((o) => (
                    <div key={o} className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {o}
                    </div>
                  ))}
                </div>
                {cs.href ? (
                  <Link href={cs.href} className="text-sm font-semibold text-sapphire-500 hover:text-sapphire-600 inline-flex items-center gap-1 transition-colors">
                    Read full case study
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ) : (
                  <button className="text-sm font-semibold text-sapphire-500 hover:text-sapphire-600 inline-flex items-center gap-1 transition-colors">
                    Read full case study
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-navy-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-30" />
        <div className="relative container-xl text-center">
          <h2 className="font-display font-bold text-2xl lg:text-3xl text-white mb-4 text-balance">
            Want to discuss your own project?
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            Book a Free 20-Minute Call →
          </Button>
        </div>
      </div>
    </div>
  );
}
