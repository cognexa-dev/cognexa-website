import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";

const BASE = "https://cognexa.in";
const URL = `${BASE}/case-studies/brainwave`;
const TITLE = "How we built Brainwave with Claude Code and BTLITC";
const DESCRIPTION =
  "Discover how Cognexa, supported by BTLITC and Claude Code, developed Brainwave, a live educational assessment platform with over 113,900 questions for JEE and NEET preparation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
  },
};

const facts = [
  ["Customer", "Cognexa"],
  ["Technology Partner", "Business Together Limited (BTLITC), UK"],
  ["Technology", "Anthropic Claude Code"],
  ["Industry", "Education Technology"],
  ["Product", "Brainwave"],
  ["Status", "Live in production"],
];

const capabilities = [
  "Blueprint-based examination paper generation.",
  "Timed online examinations.",
  "Automated marking, including negative marking.",
  "Topic-level student performance analysis.",
  "Personalised student practice.",
  "AI-assisted question generation from educational documents.",
  "Quality assurance controls that exclude rejected questions from examination pools.",
];

const results = [
  { stat: "113,900+", label: "questions in the production question bank" },
  { stat: "548", label: "source books reprocessed through the revised verification pipeline" },
  { stat: "29,077", label: "questions imported from 333 books in a single processing run" },
  { stat: "1,446", label: "additional questions imported in a subsequent batch" },
  { stat: "~1,000", label: "disputed questions withheld for teacher review instead of being published unchecked" },
  { stat: "216+", label: "engineering commits delivered by a two-person development team" },
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display font-bold text-2xl text-ink mt-12 mb-4">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="text-muted text-base leading-relaxed mb-5">{children}</p>;
}

export default function BrainwaveCaseStudyPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${URL}/#article`,
    headline: TITLE,
    description: DESCRIPTION,
    author: { "@type": "Organization", name: "Cognexa Technologies", url: BASE },
    publisher: { "@id": `${BASE}/#organization` },
    mainEntityOfPage: URL,
    url: URL,
    inLanguage: "en-IN",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${BASE}/case-studies` },
      { "@type": "ListItem", position: 3, name: "Brainwave", item: URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="bg-white">
        <div className="border-b border-slate-100 bg-paper">
          <div className="container-xl py-3">
            <nav className="flex items-center gap-2 text-xs text-muted">
              <Link href="/" className="hover:text-sapphire-600 transition-colors">Home</Link>
              <span>›</span>
              <Link href="/case-studies" className="hover:text-sapphire-600 transition-colors">Case Studies</Link>
              <span>›</span>
              <span className="text-ink">Brainwave</span>
            </nav>
          </div>
        </div>

        <div className="bg-navy-900 py-14 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 grid-dots opacity-40" />
          <div className="relative container-xl max-w-3xl">
            <p className="eyebrow-light mb-4">Case Study · Education Technology</p>
            <h1 className="font-display font-bold text-3xl lg:text-5xl text-white mb-6 leading-tight text-balance">
              {TITLE}
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Building an educational assessment platform with over 113,900 questions, a small
              development team and a different approach to software engineering.
            </p>
          </div>
        </div>

        <div className="container-xl py-14 lg:py-20">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            <article className="lg:col-span-2">
              <H2>Where it all started</H2>
              <P>
                Preparing students for India&apos;s JEE and NEET entrance examinations involves a
                considerable amount of work behind the scenes.
              </P>
              <P>
                Teachers need to prepare examination papers, maintain question banks, evaluate answers
                and understand where students need additional support. Much of this work is still
                carried out manually or through disconnected systems.
              </P>
              <P>
                At Cognexa, we wanted to bring these activities together through a single platform that
                would make examination management simpler for teachers and give students a better
                understanding of their progress.
              </P>
              <P>That was the idea behind Brainwave.</P>
              <P>
                Working with our UK-based technology partner, Business Together Limited (BTLITC), we
                used Claude Code as part of our engineering approach to develop the platform and address
                some of its more complex technical challenges.
              </P>

              <H2>The challenge was bigger than building an exam platform</H2>
              <P>
                Building an application that allows students to take examinations is one thing.
                Building a reliable question bank containing more than 100,000 questions is another.
              </P>
              <P>
                Educational content extracted from books and PDFs can contain broken mathematical
                expressions, incorrectly formatted questions and conflicting answer keys.
              </P>
              <P>
                For a teacher preparing students for a competitive entrance examination, an incorrect
                answer is not simply a technical inconvenience. It can affect a student&apos;s learning
                and undermine confidence in the assessment itself.
              </P>
              <P>
                We needed a way to process educational content at scale while maintaining control over
                its quality.
              </P>

              <H2>A different approach to software development</H2>
              <P>
                Claude Code became an important part of our engineering workflow, helping our
                development team work across the application, troubleshoot issues, improve performance
                and develop new functionality.
              </P>
              <P>
                With support from BTLITC, we used an AI-assisted engineering approach while retaining
                human oversight of technical decisions and implementation.
              </P>
              <P>
                One of the most significant areas of development was the question-bank processing
                pipeline.
              </P>
              <P>
                Rather than accepting extracted questions automatically, we introduced a process that
                checked answers against available source material, recorded where questions originated
                and allowed individual processing batches to be reversed if necessary.
              </P>
              <P>Where source answers disagreed, the questions were held back for teacher review.</P>
              <P>
                The objective was not simply to process more questions. It was to make the resulting
                question bank more reliable.
              </P>

              <H2>Brainwave today</H2>
              <P>
                Brainwave is now live in production and brings together several capabilities within a
                single platform:
              </P>
              <ul className="mb-5 space-y-2">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-muted text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sapphire-400 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>

              <H2>What we achieved</H2>
              <P>Working with a small engineering team, we delivered:</P>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {results.map((r) => (
                  <div key={r.stat} className="rounded-xl border border-slate-100 bg-paper p-5">
                    <p className="font-display font-bold text-3xl text-sapphire-600 mb-1">{r.stat}</p>
                    <p className="text-muted text-sm leading-snug">{r.label}</p>
                  </div>
                ))}
              </div>
              <P>
                These results demonstrate what a small team can achieve when AI-assisted development is
                combined with a structured engineering approach.
              </P>

              <H2>Working with BTLITC</H2>
              <P>
                Our collaboration with Business Together Limited supported our use of Claude Code as
                part of the Brainwave development initiative.
              </P>
              <P>
                The engagement brought together our understanding of the educational requirements with
                BTLITC&apos;s experience in technology and AI-assisted engineering.
              </P>
              <P>
                For us, the value of this approach was not simply the ability to write code using AI,
                but the opportunity to apply it to practical engineering challenges while keeping
                quality, verification and human judgement at the centre of the process.
              </P>

              <H2>What we learned</H2>
              <P>
                AI-assisted development does not remove the need for good engineering practices. If
                anything, it makes them more important.
              </P>
              <P>
                Every significant change still needs to be understood, tested and reviewed. When
                dealing with educational content, disputed answers must be investigated rather than
                accepted simply because an AI system generated them.
              </P>
              <P>
                Claude Code helped us build and improve Brainwave through our engineering workflow. The
                platform&apos;s in-application AI functionality uses separate model integrations.
              </P>
              <P>
                Brainwave demonstrates how smaller technology teams can use AI-assisted software
                development to deliver substantial, real-world applications without losing control over
                the quality of their work.
              </P>

              <div className="mt-8 space-y-2 text-sm">
                <p className="text-ink">
                  <strong>Explore Brainwave:</strong>{" "}
                  <a href="https://brainwave.cognexa.in/" target="_blank" rel="noopener" className="text-sapphire-600 hover:underline">
                    brainwave.cognexa.in
                  </a>
                </p>
                <p className="text-ink">
                  <strong>Our technology partner:</strong> Business Together Limited (BTLITC) —{" "}
                  <a href="https://www.btlitc.co.uk/" target="_blank" rel="noopener" className="text-sapphire-600 hover:underline">
                    btlitc.co.uk
                  </a>
                </p>
              </div>
              <p className="text-muted text-xs mt-8 pt-6 border-t border-slate-100">
                Published by Cognexa in collaboration with Business Together Limited (BTLITC).
              </p>
            </article>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-slate-100 bg-paper p-6 sticky top-24">
                <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">At a glance</p>
                <dl className="space-y-3">
                  {facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-muted">{k}</dt>
                      <dd className="text-sm font-semibold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6">
                  <Button href="https://brainwave.cognexa.in/" external variant="primary" size="md">
                    Explore Brainwave →
                  </Button>
                </div>
                <Link
                  href="/case-studies"
                  className="mt-5 flex items-center gap-2 text-sm font-semibold text-sapphire-500 hover:text-sapphire-700 transition-colors"
                >
                  ← All case studies
                </Link>
              </div>
            </aside>
          </div>
        </div>

        <div className="bg-navy-900 py-16 relative overflow-hidden">
          <div className="absolute inset-0 grid-dots opacity-30" />
          <div className="relative container-xl text-center">
            <h2 className="font-display font-bold text-2xl lg:text-3xl text-white mb-4 text-balance">
              Want to build something like this with a small team?
            </h2>
            <Button href="/contact" variant="primary" size="lg">
              Talk to Cognexa →
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
