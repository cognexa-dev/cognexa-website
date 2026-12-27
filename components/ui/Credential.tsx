export default function Credential() {
  return (
    <section className="bg-paper border-t border-slate-100 py-14" aria-labelledby="credential-heading">
      <div className="container-xl max-w-3xl text-center">
        <p className="eyebrow mb-3">Team credential</p>
        <h2 id="credential-heading" className="font-display font-bold text-2xl lg:text-3xl text-ink text-balance mb-3">
          Claude Certified Architect – Professional
        </h2>
        <p className="text-muted">
          Our team includes an architect who holds this certification from Anthropic for designing solutions with Claude.
        </p>
      </div>
    </section>
  );
}
