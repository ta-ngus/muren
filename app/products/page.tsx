import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "What We Build",
  description:
    "Websites, AI automation, fintech and proptech platforms, data engineering, cloud, and custom enterprise software built around your challenge.",
  alternates: { canonical: "/products" },
};

const capabilities = [
  { category: "Web", name: "Website & Web App Development", description: "Modern, responsive websites and web applications, from marketing sites to full-featured platforms, built for performance and designed to turn visitors into clients." },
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
      <PageHero
        eyebrow="What We Build"
        title="Solutions shaped around your challenge."
        description="Every organization's problem is different. Here's where we bring the deepest expertise, and what we can build for you."
        image="/images/service-web.jpg"
        video="/videos/products.mp4"
      />

      {/* Capabilities */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">What we can build for you</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-x-16">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.name} delay={(i % 2) * 100}>
              <div className="group border-t border-surface-border hover:border-blue transition-colors pt-6 pb-12">
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-2">
                  {cap.category}
                </p>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-blue transition-colors">
                  {cap.name}
                </h3>
                <p className="text-slate leading-relaxed">{cap.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-charcoal text-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan mb-3">How we work</p>
              <h2 className="text-3xl md:text-4xl font-semibold">From idea to launch</h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 120}>
                <div className="border-t border-white/20 pt-6 h-full">
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-cyan">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold mt-3 mb-2">{p.step}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <Reveal>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Who we work with</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-8">Industries we serve</h2>
          <ul className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <li key={industry} className="border border-surface-border text-foreground text-sm px-4 py-2">
                {industry}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Built by us */}
      <section className="bg-surface py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Proven in production</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Built by us</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full border border-surface-border border-t-4 border-t-violet bg-background p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-violet">Fintech</p>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">BiasharaIQ</h3>
                <p className="text-slate">A financial management and tax compliance platform for businesses.</p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="h-full border border-surface-border border-t-4 border-t-cyan bg-background p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan">Proptech</p>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">Amiri Lease</h3>
                <p className="text-slate">An AI-powered commercial lease management platform.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA on a photo */}
      <section className="relative isolate overflow-hidden text-white">
        <Image src="/images/service-ai.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-charcoal/80" />
        <div className="max-w-6xl mx-auto px-6 py-24">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl leading-tight">Have a project in mind?</h2>
            <p className="mt-5 text-white/80 max-w-xl text-lg">
              Let&apos;s talk through what you&apos;re trying to build and figure out the right approach together.
            </p>
            <Link href="/contact" className="fold-tr btn-shine mt-8 inline-block bg-blue hover:bg-violet text-white font-semibold px-8 py-4 transition-colors">
              Let&apos;s Talk
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}