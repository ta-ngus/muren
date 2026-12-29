import Link from "next/link";
import Reveal from "@/components/Reveal";
import Spotlight from "@/components/Spotlight";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What We Build",
  description: "Websites, AI automation, fintech and proptech platforms, data engineering, cloud, and custom enterprise software built around your challenge.",
  alternates: { canonical: "/products" },
};

const accents = ["blue", "violet", "cyan", "emerald", "amber"];

const capabilities = [
  { category: "Web", name: "Website & Web App Development", description: "Modern, responsive websites and web applications, from marketing sites to full-featured platforms, built for performance and designed to convert visitors into clients." },
  { category: "Fintech", name: "Financial & Compliance Systems", description: "Platforms that simplify financial operations, automate tax and regulatory compliance, and give businesses real-time visibility into their finances." },
  { category: "Proptech", name: "Lease & Property Management", description: "AI-powered platforms that automate lease administration, document processing, and portfolio management for property and real estate operations." },
  { category: "AI & Automation", name: "Intelligent Automation Solutions", description: "Systems that use AI to automate repetitive workflows, process documents, and surface insights, freeing teams to focus on higher-value work." },
  { category: "Enterprise", name: "Custom Enterprise Software", description: "Tailored software built around how your organization actually operates, from internal tools to full-scale platforms." },
  { category: "Data", name: "Data Engineering & Analytics", description: "Pipelines and dashboards that turn raw data into decisions, built to scale as your data and your questions grow." },
  { category: "Cloud", name: "Cloud & Digital Transformation", description: "Migration, modernization, and infrastructure strategy that moves organizations from legacy systems to scalable, cloud-native operations." },
  { category: "Strategy", name: "Technology Consulting", description: "Not sure what to build or where to start? We help you scope the right solution, choose the right architecture, and plan a roadmap before writing a line of code." },
];

const process = [
  { step: "Discover", description: "We start by understanding your goals, constraints, and the problem you're actually trying to solve." },
  { step: "Design", description: "We map out the right architecture and user experience before writing production code." },
  { step: "Build", description: "We develop in focused iterations, keeping you involved and informed at every stage." },
  { step: "Launch", description: "We ship, monitor, and support the solution as it goes live and scales with you." },
];

const industries = ["Fintech", "Real Estate", "Retail & E-commerce", "Healthcare", "Logistics", "Professional Services", "Startups"];

export default function Products() {
  return (
    <div>
      <Spotlight className="overflow-hidden bg-prism-gradient text-white">
        <div className="absolute bottom-0 -left-12 w-60 h-60 bg-white/10 fold-bl animate-drift" />
        <div className="absolute bottom-10 left-10 w-52 h-52 bg-amber/20 rounded-full glow-orb animate-drift" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <Reveal>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-white/80 uppercase">What We Build</span>
            <h1 className="text-4xl md:text-5xl font-semibold mt-3 mb-4">Solutions shaped around your challenge.</h1>
            <p className="max-w-2xl mx-auto text-white/80 text-lg font-light mt-2">
              Every organization&apos;s problem is different. Here&apos;s where
              we bring the deepest expertise and what we can build for you.
            </p>
          </Reveal>
        </div>
      </Spotlight>

      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {capabilities.map((cap, i) => (
          <Reveal key={cap.name} delay={(i % 3) * 100}>
            <div className={`fold-tr bg-surface border-t-4 border border-surface-border p-8 shadow-sm glow-hover transition-all duration-300 h-full`} style={{ borderTopColor: `var(--color-${accents[i % accents.length]})` }}>
              <span className={`font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase`} style={{ color: `var(--color-${accents[i % accents.length]})` }}>
                {cap.category}
              </span>
              <h3 className="text-xl font-semibold text-foreground mt-2 mb-3">{cap.name}</h3>
              <p className="text-slate leading-relaxed text-sm">{cap.description}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-charcoal py-24 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-cyan uppercase">How we work</span>
              <h2 className="text-3xl font-semibold mt-2">From idea to launch</h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 120}>
                <div className="relative pl-6 border-l-2 border-blue/40 h-full">
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-cyan uppercase">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-semibold mt-2 mb-2">{p.step}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Reveal>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-blue uppercase">Who we work with</span>
            <h2 className="text-2xl font-semibold text-foreground mt-2 mb-8">Industries We Serve</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap justify-center gap-3">
              {industries.map((industry) => (
                <span key={industry} className="fold-tr bg-surface border border-surface-border text-foreground text-sm font-medium px-5 py-2">
                  {industry}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-12">
              <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-blue uppercase">Proven in production</span>
              <h2 className="text-3xl font-semibold text-foreground mt-2">Built by MetricForge Technologies</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="fold-tr bg-background border border-surface-border p-8 shadow-sm h-full">
                <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-violet uppercase">Fintech</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">BiasharaIQ</h3>
                <p className="text-slate text-sm">A financial management and tax compliance platform for businesses.</p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="fold-tr bg-background border border-surface-border p-8 shadow-sm h-full">
                <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-cyan uppercase">Proptech</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">Amiri Lease</h3>
                <p className="text-slate text-sm">An AI-powered commercial lease management platform.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <Reveal>
          <h2 className="text-3xl font-semibold text-foreground mb-4">Have a Project in Mind?</h2>
          <p className="text-slate max-w-xl mx-auto mb-8">Let&apos;s talk through what you&apos;re trying to build and figure out the right approach together.</p>
          <Link href="/contact" className="fold-tr btn-shine bg-charcoal hover:bg-charcoal-light text-white font-semibold px-8 py-4 transition-colors inline-block">Let&apos;s Talk</Link>
        </Reveal>
      </section>
    </div>
  );
}