import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { caseStudies } from "@/lib/caseStudies";

const BASE = "https://cognexa.in";
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  const url = `${BASE}/case-studies/${slug}`;
  return {
    title: cs.title,
    description: cs.description,
    alternates: { canonical: url },
    openGraph: { title: cs.title, description: cs.description, url, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <div className="bg-white">
      <div className="bg-navy-900 py-14 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="relative container-xl max-w-3xl">
          <p className="eyebrow-light mb-4">Case Study · {cs.industry}</p>
          <h1 className="font-display font-bold text-3xl lg:text-5xl text-white mb-6 leading-tight text-balance">{cs.title}</h1>
          <p className="text-white/60 text-lg leading-relaxed">{cs.description}</p>
        </div>
      </div>

      <div className="container-xl py-14 lg:py-20 grid lg:grid-cols-3 gap-12 lg:gap-16">
        <article className="lg:col-span-2 space-y-12">
          <section aria-label={cs.flow.title} className="rounded-2xl border border-slate-100 bg-paper p-6">
            <h2 className="text-sm font-semibold text-ink mb-4">{cs.flow.title}</h2>
            <ol className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              {cs.flow.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-sm font-semibold text-ink">
                  <span className="rounded-lg border border-slate-200 bg-white px-3 py-2">{step}</span>
                  {i < cs.flow.steps.length - 1 && <span aria-hidden="true" className="hidden sm:inline text-muted">→</span>}
                </li>
              ))}
            </ol>
          </section>
          {cs.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display font-bold text-2xl text-ink mb-4">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="text-muted text-base leading-relaxed mb-5">{p}</p>
              ))}
              {s.bullets && (
                <ul className="space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-muted text-base leading-relaxed">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-sapphire-400 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <aside>
          <div className="rounded-2xl border border-slate-100 bg-paper p-6 sticky top-24">
            <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">At a glance</h2>
            <dl className="space-y-3 mb-6">
              {cs.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-muted">{k}</dt>
                  <dd className="text-sm font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Button href="/contact" variant="primary" size="md">Talk to Cognexa →</Button>
            <Link href="/case-studies" className="mt-5 block text-sm font-semibold text-sapphire-500 hover:text-sapphire-700 transition-colors">
              ← All case studies
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
