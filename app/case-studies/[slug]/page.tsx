import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { caseStudies, type CaseStudyEvidenceRow } from "@/lib/caseStudies";

const BASE = "https://cognexa.in";
const WA_NUMBER = "919898931509";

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

const accentStyles = {
  sapphire: {
    buttonVariant: "primary" as const,
    metricText: "text-sapphire-600",
    dot: "bg-sapphire-400",
    stepBadge: "bg-sapphire-500/10 text-sapphire-600 border-sapphire-500/20",
    ctaBand: "bg-navy-900",
    ctaPrimary: "primary" as const,
    linkText: "text-sapphire-500 hover:text-sapphire-700",
  },
  crimson: {
    buttonVariant: "crimson" as const,
    metricText: "text-crimson-600",
    dot: "bg-crimson-500",
    stepBadge: "bg-crimson-500/10 text-crimson-600 border-crimson-500/20",
    ctaBand: "bg-crimson-600",
    ctaPrimary: "secondary" as const,
    linkText: "text-crimson-600 hover:text-crimson-700",
  },
  teal: {
    buttonVariant: "teal" as const,
    metricText: "text-teal-700",
    dot: "bg-teal-600",
    stepBadge: "bg-teal-600/10 text-teal-700 border-teal-600/20",
    ctaBand: "bg-navy-900",
    ctaPrimary: "teal" as const,
    linkText: "text-teal-700 hover:text-teal-800",
  },
};

function barColor(tone: CaseStudyEvidenceRow["tone"]) {
  switch (tone) {
    case "danger":
      return "bg-crimson-500";
    case "warning":
      return "bg-amber-500";
    case "positive":
      return "bg-teal-600";
    default:
      return "bg-slate-400";
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const url = `${BASE}/case-studies/${slug}`;
  const accent = accentStyles[cs.accent ?? "sapphire"];
  const waHref = cs.cta?.whatsappMessage
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(cs.cta.whatsappMessage)}`
    : null;

  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}/#article`,
      headline: cs.title,
      description: cs.description,
      author: { "@type": "Organization", name: "Cognexa Technologies", url: BASE },
      publisher: { "@id": `${BASE}/#organization` },
      mainEntityOfPage: url,
      url,
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: `${BASE}/case-studies` },
        { "@type": "ListItem", position: 3, name: cs.tag, item: url },
      ],
    },
  ];

  if (cs.faqs && cs.faqs.length > 0) {
    schemaGraph.push({
      "@type": "FAQPage",
      mainEntity: cs.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": schemaGraph };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb bar */}
      <div className="border-b border-slate-100 bg-paper">
        <div className="container-xl py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-sapphire-600 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">›</span>
            <Link href="/case-studies" className="hover:text-sapphire-600 transition-colors">
              Case Studies
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-ink font-medium">{cs.tag}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-navy-900 py-14 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="relative container-xl max-w-4xl">
          <p className="eyebrow-light mb-4">{cs.heroEyebrow ?? `Case Study · ${cs.industry}`}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight text-balance">
            {cs.title}
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-3xl">{cs.description}</p>

          {cs.cta && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button href={cs.cta.primaryHref} variant={accent.buttonVariant} size="lg">
                {cs.cta.primaryLabel}
              </Button>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 text-white font-semibold text-base hover:bg-white/10 hover:border-white/40 transition-all"
                >
                  WhatsApp us directly
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Verified metrics strip */}
      {cs.metrics && cs.metrics.length > 0 && (
        <section aria-label="Measured highlights" className="bg-paper border-b border-slate-200/80">
          <div className="container-xl py-8 lg:py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {cs.metrics.map((m) => (
                <div key={m.label} className="lg:border-l-2 lg:border-slate-200 lg:pl-5">
                  <p className={`font-display font-bold text-3xl lg:text-4xl tracking-tight tabular-nums ${accent.metricText}`}>
                    {m.value}
                  </p>
                  <p className="text-sm font-semibold text-ink mt-1 leading-snug">{m.label}</p>
                  {m.note && <p className="text-xs text-muted mt-1 leading-snug">{m.note}</p>}
                </div>
              ))}
            </div>
            {cs.metricsCaption && (
              <p className="text-xs text-muted mt-6 pt-5 border-t border-slate-200/70 max-w-3xl leading-relaxed">
                {cs.metricsCaption}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Main layout */}
      <div className="container-xl py-14 lg:py-20 grid lg:grid-cols-3 gap-12 lg:gap-16">
        <article className="lg:col-span-2 space-y-14 min-w-0">
          {/* Architecture flow */}
          <section aria-label={cs.flow.title} className="rounded-2xl border border-slate-200/80 bg-paper p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-4">{cs.flow.title}</h2>
            <ol className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              {cs.flow.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 text-sm font-semibold text-ink">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
                    <span className="font-mono text-[11px] font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </span>
                  {i < cs.flow.steps.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline text-slate-400 font-normal">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>

          {/* Opening narrative sections (first two) */}
          {cs.sections.slice(0, 2).map((s) => (
            <section key={s.heading}>
              <h2 className="font-display font-bold text-2xl lg:text-3xl text-ink mb-4 tracking-tight">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="text-muted text-base leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="space-y-2.5 mt-4">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-ink/90 text-base leading-relaxed">
                      <span className={`mt-2.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${accent.dot}`} />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Live audit evidence */}
          {cs.evidence && (
            <section aria-labelledby="audit-evidence-heading" className="space-y-8">
              <div>
                <p className="eyebrow mb-2">Verified telemetry</p>
                <h2 id="audit-evidence-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink mb-3 tracking-tight">
                  {cs.evidence.heading}
                </h2>
                {cs.evidence.intro && (
                  <p className="text-muted text-base leading-relaxed max-w-2xl">{cs.evidence.intro}</p>
                )}
              </div>

              <div className="space-y-6">
                {cs.evidence.groups.map((group) => (
                  <div key={group.title} className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden">
                    <div className="px-6 py-4 bg-paper border-b border-slate-200/70">
                      <h3 className="font-display font-bold text-lg text-ink">{group.title}</h3>
                      {group.subtitle && <p className="text-xs text-muted mt-0.5">{group.subtitle}</p>}
                    </div>
                    <div className="divide-y divide-slate-100">
                      {group.rows.map((row) => (
                        <div key={row.label} className="px-6 py-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                            <span className="text-sm font-semibold text-ink">{row.label}</span>
                            <span className="font-mono text-sm font-bold text-ink tabular-nums">{row.value}</span>
                          </div>
                          {typeof row.percent === "number" && (
                            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-2" aria-hidden="true">
                              <div
                                className={`h-full rounded-full ${barColor(row.tone)}`}
                                style={{ width: `${Math.max(4, Math.min(100, row.percent))}%` }}
                              />
                            </div>
                          )}
                          <p className="text-xs text-muted leading-relaxed">{row.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {cs.evidence.callout && (
                <div className="rounded-2xl bg-navy-900 text-white p-6 lg:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson-400 mb-2">
                    {cs.evidence.callout.label}
                  </p>
                  <p className="text-base text-white/90 leading-relaxed">{cs.evidence.callout.text}</p>
                </div>
              )}
            </section>
          )}

          {/* Before vs After comparison */}
          {cs.beforeAfter && (
            <section aria-labelledby="before-after-heading">
              <p className="eyebrow mb-2">Business impact</p>
              <h2 id="before-after-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink mb-3 tracking-tight">
                {cs.beforeAfter.heading}
              </h2>
              {cs.beforeAfter.intro && (
                <p className="text-muted text-base leading-relaxed mb-6">{cs.beforeAfter.intro}</p>
              )}
              <div className="rounded-2xl border border-slate-200/80 overflow-hidden">
                <div className="hidden md:grid md:grid-cols-12 bg-navy-900 text-white text-xs font-semibold uppercase tracking-wider px-5 py-3">
                  <span className="col-span-3">Area</span>
                  <span className="col-span-4 text-white/70">Before Kavach</span>
                  <span className="col-span-5 text-white">With Kavach</span>
                </div>
                <div className="divide-y divide-slate-100 bg-white">
                  {cs.beforeAfter.rows.map((row) => (
                    <div key={row.area} className="grid md:grid-cols-12 gap-3 md:gap-4 px-5 py-4">
                      <div className="md:col-span-3 font-display font-bold text-sm text-ink">{row.area}</div>
                      <div className="md:col-span-4 text-sm text-muted leading-relaxed">
                        <span className="md:hidden block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                          Before
                        </span>
                        {row.before}
                      </div>
                      <div className="md:col-span-5 text-sm text-ink leading-relaxed font-medium">
                        <span className="md:hidden block text-[11px] font-semibold uppercase tracking-wider text-teal-700 mb-0.5">
                          With Kavach
                        </span>
                        {row.after}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Remaining narrative sections */}
          {cs.sections.slice(2).map((s) => (
            <section key={s.heading}>
              <h2 className="font-display font-bold text-2xl lg:text-3xl text-ink mb-4 tracking-tight">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="text-muted text-base leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="space-y-2.5 mt-4">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-ink/90 text-base leading-relaxed">
                      <span className={`mt-2.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${accent.dot}`} />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Honest scope */}
          {cs.scopeNote && (
            <section aria-labelledby="scope-heading" className="rounded-2xl border border-slate-200/80 bg-paper p-6 lg:p-8">
              <p className="eyebrow mb-2">Transparency</p>
              <h2 id="scope-heading" className="font-display font-bold text-2xl text-ink mb-3 tracking-tight">
                {cs.scopeNote.heading}
              </h2>
              {cs.scopeNote.intro && (
                <p className="text-muted text-sm leading-relaxed mb-6">{cs.scopeNote.intro}</p>
              )}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-3">
                    What Kavach handles
                  </h3>
                  <ul className="space-y-2.5">
                    {cs.scopeNote.does.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink leading-relaxed">
                        <svg className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-3">
                    What it does not replace
                  </h3>
                  <ul className="space-y-2.5">
                    {cs.scopeNote.doesNot.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted leading-relaxed">
                        <svg className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Audience */}
          {cs.audience && (
            <section aria-labelledby="audience-heading">
              <p className="eyebrow mb-2">Fit</p>
              <h2 id="audience-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink mb-3 tracking-tight">
                {cs.audience.heading}
              </h2>
              {cs.audience.intro && (
                <p className="text-muted text-base leading-relaxed mb-6">{cs.audience.intro}</p>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                {cs.audience.items.map((item) => (
                  <div key={item.title} className="rounded-xl border border-slate-200/80 bg-white p-5">
                    <h3 className="font-display font-bold text-base text-ink mb-1.5">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 3-step offer path */}
          {cs.offerSteps && (
            <section aria-labelledby="offer-steps-heading" className="space-y-6">
              <div>
                <p className="eyebrow mb-2">Getting started</p>
                <h2 id="offer-steps-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink mb-3 tracking-tight">
                  {cs.offerSteps.heading}
                </h2>
                {cs.offerSteps.intro && (
                  <p className="text-muted text-base leading-relaxed">{cs.offerSteps.intro}</p>
                )}
              </div>
              <div className="space-y-4">
                {cs.offerSteps.steps.map((s) => (
                  <div key={s.step} className="rounded-2xl border border-slate-200/80 bg-white p-6">
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="font-mono text-xs font-bold text-muted uppercase tracking-wider">{s.step}</span>
                      {s.tag && (
                        <span className={`tag border text-[11px] px-2.5 py-0.5 ${accent.stepBadge}`}>
                          {s.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink mb-2">{s.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{s.description}</p>
                    {s.bullets && (
                      <ul className="mt-3 space-y-1.5">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-ink/90">
                            <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${accent.dot}`} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
              {cs.offerSteps.footnote && (
                <p className="text-xs text-muted leading-relaxed">{cs.offerSteps.footnote}</p>
              )}
            </section>
          )}

          {/* FAQs */}
          {cs.faqs && cs.faqs.length > 0 && (
            <section aria-labelledby="faq-heading">
              <p className="eyebrow mb-2">Questions</p>
              <h2 id="faq-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink mb-6 tracking-tight">
                Common questions from office owners
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {cs.faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-base text-ink hover:text-sapphire-600 transition-colors">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="text-muted text-xl leading-none transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-muted leading-relaxed pr-8">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sticky sidebar */}
        <aside>
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border border-slate-200/80 bg-paper p-6">
              <h2 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">At a glance</h2>
              <dl className="space-y-3 mb-6">
                {cs.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className="text-sm font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              {!cs.cta && (
                <Button href="/contact" variant={accent.buttonVariant} size="md">
                  Talk to Cognexa →
                </Button>
              )}

              <Link
                href="/case-studies"
                className={`mt-5 block text-sm font-semibold transition-colors ${accent.linkText}`}
              >
                ← All case studies
              </Link>
            </div>

            {cs.cta && (
              <div className="rounded-2xl bg-navy-900 p-6 text-white">
                <h2 className="font-display font-bold text-lg mb-2">
                  {cs.cta.sidebarHeading ?? "Discuss your setup"}
                </h2>
                <p className="text-white/65 text-sm leading-relaxed mb-5">
                  {cs.cta.sidebarText ?? "Book a free 20-minute call for practical next steps. No obligation."}
                </p>
                <Button
                  href={cs.cta.primaryHref}
                  variant={accent.buttonVariant}
                  size="md"
                  className="w-full justify-center"
                >
                  {cs.cta.primaryLabel}
                </Button>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center w-full px-4 py-2.5 rounded-lg border border-white/20 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Message on WhatsApp
                  </a>
                )}
                <p className="text-xs text-white/50 mt-4 text-center">
                  Or call{" "}
                  <a href="tel:+919898931509" className="text-white/80 hover:text-white underline">
                    +91 98989 31509
                  </a>
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Bottom CTA band */}
      <div className={`${accent.ctaBand} py-16 lg:py-20 relative overflow-hidden`}>
        <div className="absolute inset-0 grid-dots opacity-30" />
        <div className="relative container-xl text-center max-w-2xl">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4 text-balance">
            {cs.cta?.heading ?? "Want to discuss your own project?"}
          </h2>
          <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">
            {cs.cta?.description ?? "Start with a free 20-minute call. No obligation, just clear next steps."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button href={cs.cta?.primaryHref ?? "/contact"} variant={accent.ctaPrimary} size="lg">
              {cs.cta?.primaryLabel ?? "Book a Free 20-Minute Call →"}
            </Button>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-colors"
              >
                WhatsApp us directly
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
