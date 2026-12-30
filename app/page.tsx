import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import Hero from "@/components/Hero";
import VideoBand from "@/components/VideoBand";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const ticker = [
  "Websites & Web Apps",
  "AI & Automation",
  "Fintech Platforms",
  "Proptech",
  "Data Engineering",
  "Cloud & Transformation",
  "Technology Consulting",
];

const services = [
  {
    label: "Software & Web",
    title: "Websites and platforms built around how you work",
    text: "From marketing sites to full web applications, we build fast, secure, easy-to-use software tailored to your operations.",
    points: ["Websites and web apps", "Custom enterprise software", "Fintech and proptech platforms"],
    image: "/images/service-web.jpg",
    alt: "Developer building a web application on a laptop",
  },
  {
    label: "AI & Automation",
    title: "Automation that frees your team for higher-value work",
    text: "Systems that use AI to automate repetitive workflows, process documents, and surface insights.",
    points: ["Intelligent document processing", "Workflow automation", "AI-assisted decision support"],
    image: "/images/service-ai.jpg",
    alt: "Abstract visualisation of artificial intelligence and automation",
  },
  {
    label: "Data & Cloud",
    title: "From raw data to decisions, on a platform that scales",
    text: "Pipelines, dashboards, and cloud infrastructure that turn data into decisions and move legacy systems to modern platforms.",
    points: ["Data engineering and analytics", "Cloud migration and modernisation", "Technology consulting"],
    image: "/images/service-data.jpg",
    alt: "Analytics dashboards showing business data",
  },
];

const principles = [
  { title: "Product company and technology partner", text: "We build our own software products and take on custom projects, so we bring real product experience to yours." },
  { title: "Built to last", text: "Quality, scalability, and usability come first, so what we deliver keeps its value as you grow." },
  { title: "Secure and reliable", text: "Security and dependable performance are designed in from day one, not added later." },
  { title: "Focused on outcomes", text: "We start with the problem you need solved, then choose the technology, not the other way round." },
];

const waNumber = siteConfig.whatsapp.replace(/\D/g, "");
const ghostButton =
  "fold-tr border border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-8 py-4 transition-colors";

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Scrolling ticker */}
      <div className="bg-charcoal border-y border-white/10 py-4 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {ticker.map((t) => (
                <li key={t} className="flex items-center gap-6 px-6 font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-white/70">
                  {t}
                  <span className="text-cyan">◆</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* What we do */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <div className="max-w-2xl mb-16">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">What we do</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Technology that solves real problems</h2>
          </div>
        </Reveal>

        <div className="space-y-24">
          {services.map((s, i) => {
            const imageLeft = i % 2 === 0;
            return (
              <div key={s.title} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                <ImageReveal
                  from={imageLeft ? "left" : "right"}
                  className={`aspect-[4/3] fold-tr bg-surface ${imageLeft ? "" : "md:order-2"}`}
                >
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover dark:brightness-90 transition-transform duration-700 group-hover:scale-105"
                  />
                </ImageReveal>
                <Reveal direction={imageLeft ? "right" : "left"} delay={150}>
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-violet mb-3">{s.label}</p>
                    <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">{s.title}</h3>
                    <p className="text-slate leading-relaxed mb-6">{s.text}</p>
                    <ul className="space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-slate">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16">
            <Link href="/products" className="text-blue font-semibold hover:text-violet transition-colors">
              See everything we build →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Why us */}
      <section className="bg-surface py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Why work with us</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Technology built for lasting value</h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-x-16 gap-y-12">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 120}>
                <div className="border-t border-surface-border hover:border-blue transition-colors pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-slate leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video band (add public/videos/band.mp4; without it, the dark gradient shows) */}
      <VideoBand
        video="/videos/band.mp4"
        eyebrow="How we work"
        title="From first idea to launch, built alongside you."
        text="We build in focused iterations and keep you involved and informed at every stage."
        href="/products"
        cta="See our process"
      />

      {/* Our products */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Our products</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Software we have built ourselves</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8">
          <Reveal direction="left">
            <div className="h-full border border-surface-border border-t-4 border-t-violet bg-surface p-8 transition-transform duration-300 hover:-translate-y-1">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-violet">Fintech</p>
              <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">BiasharaIQ</h3>
              <p className="text-slate">A financial management and tax compliance platform designed to simplify financial operations for businesses.</p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={150}>
            <div className="h-full border border-surface-border border-t-4 border-t-cyan bg-surface p-8 transition-transform duration-300 hover:-translate-y-1">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan">Proptech</p>
              <h3 className="text-xl font-semibold text-foreground mt-2 mb-2">Amiri Lease</h3>
              <p className="text-slate">An AI-powered commercial lease management platform that automates lease administration through intelligent document processing and workflow automation.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA on a photo */}
      <section className="relative isolate overflow-hidden text-white">
        <Image src="/images/about.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-charcoal/80" />
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-28">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl leading-tight">Let&apos;s build something impactful.</h2>
            <p className="mt-5 text-white/80 max-w-xl text-lg">
              Whether you need a custom solution or want to explore what we can build, we&apos;d love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="fold-tr btn-shine bg-blue hover:bg-violet text-white font-semibold px-8 py-4 transition-colors">
                Start a Conversation
              </Link>
              {waNumber && (
                <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className={ghostButton}>
                  Chat on WhatsApp
                </a>
              )}
              <a href={`mailto:${siteConfig.email}`} className={ghostButton}>
                Email Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}