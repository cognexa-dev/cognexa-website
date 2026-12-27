import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";

const items = [
  {
    href: "/case-studies/brainwave",
    tag: "Education Technology",
    title: "Brainwave: a live JEE and NEET assessment platform",
    description: "Built by a two-person team, with a question bank of more than 113,900 questions.",
  },
  ...caseStudies.map((c) => ({
    href: `/case-studies/${c.slug}`,
    tag: c.industry,
    title: c.title,
    description: c.description,
  })),
];

export default function RecentWork() {
  return (
    <section className="bg-white section-pad border-t border-slate-100" aria-labelledby="recent-work-heading">
      <div className="container-xl">
        <p className="eyebrow mb-4">Case studies</p>
        <h2 id="recent-work-heading" className="font-display font-bold text-3xl lg:text-4xl text-ink mb-12">
          Work we can show you.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col rounded-2xl border border-slate-100 p-7 hover:border-sapphire-200 hover:shadow-enterprise transition-all"
            >
              <span className="text-xs font-semibold text-muted mb-3">{item.tag}</span>
              <h3 className="font-display font-bold text-xl text-ink mb-3 leading-snug">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-6">{item.description}</p>
              <span className="mt-auto text-sm font-semibold text-sapphire-500">Read case study →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
