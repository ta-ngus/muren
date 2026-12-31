import Link from "next/link";
import Reveal from "@/components/Reveal";

const products = [
  {
    category: "Fintech",
    name: "BiasharaIQ",
    slug: "biasharaiq",
    text: "A financial management and tax compliance platform designed to simplify financial operations for businesses.",
    top: "border-t-violet",
  },
  {
    category: "Proptech",
    name: "Amiri Lease",
    slug: "amiri-lease",
    text: "An AI-powered commercial lease management platform that automates lease administration through intelligent document processing and workflow automation.",
    top: "border-t-cyan",
  },
];

export default function ProductCards() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {products.map((p, i) => (
        <Reveal key={p.name} direction={i === 0 ? "left" : "right"} delay={i * 150}>
          <div className={`flex h-full flex-col border border-surface-border border-t-4 ${p.top} bg-surface p-8 transition-transform duration-300 hover:-translate-y-1`}>
            <div className="flex items-start justify-between gap-4">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue">
                {p.category}
              </p>
              <span className="inline-flex items-center gap-2 border border-amber/60 bg-amber/10 px-2.5 py-1 text-xs font-medium text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                Coming soon
              </span>
            </div>
            <h3 className="mt-3 mb-2 text-xl font-semibold text-foreground">{p.name}</h3>
            <p className="text-slate">{p.text}</p>
            <div className="mt-auto pt-6">
              <div className="border-t border-surface-border pt-5">
                <Link
                  href={`/contact?product=${p.slug}#quote`}
                  className="fold-tr btn-shine inline-block bg-blue hover:bg-violet text-white text-sm font-semibold px-6 py-3 transition-colors"
                >
                  Request early access
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}