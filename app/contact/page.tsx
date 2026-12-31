import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

const presets: Record<string, { projectType: string; message: string }> = {
  biasharaiq: {
    projectType: "Fintech / Financial System",
    message: "I would like early access to BiasharaIQ.",
  },
  "amiri-lease": {
    projectType: "Proptech / Lease Management",
    message: "I would like early access to Amiri Lease.",
  },
};

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote or tell us about your project. ${siteConfig.name} builds websites, AI automation, fintech and enterprise software.`,
  alternates: { canonical: "/contact" },
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  const preset = product && Object.hasOwn(presets, product) ? presets[product] : undefined;

  return (
    <div>
      <PageHero
        eyebrow="Get in touch"
        title="Let's talk about your next project."
        image="/images/about.jpg"
      />

      <section id="quote" className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-5 gap-14 scroll-mt-20">
        <div className="md:col-span-3">
          <Reveal direction="left">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Request a quote</h2>
            <p className="text-slate mb-8">
              Tell us a little about what you need and we&apos;ll reply by email. The budget and timeline are optional.
            </p>
            <ContactForm preset={preset} />
          </Reveal>
        </div>

        <aside className="md:col-span-2">
          <Reveal direction="right" delay={150}>
            <div className="md:sticky md:top-28 space-y-8">
              <div className="bg-charcoal text-white p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan">
                  Not sure where to start?
                </p>
                <h3 className="text-xl font-semibold mt-3 mb-3">Book a free consultation</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Talk through your idea or challenge with us, no commitment required. We&apos;ll help you work out the right approach before any work begins.
                </p>
                <a
                  href={`mailto:${siteConfig.email}?subject=Consultation%20Request`}
                  className="fold-tr btn-shine inline-block bg-blue hover:bg-violet text-white font-semibold px-6 py-3 text-sm transition-colors"
                >
                  Request a Call
                </a>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="border-t border-surface-border pt-4">
                  <dt className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-slate">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${siteConfig.email}`} className="text-foreground hover:text-blue transition-colors break-all">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div className="border-t border-surface-border pt-4">
                  <dt className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-slate">Location</dt>
                  <dd className="mt-1 text-foreground">{siteConfig.location}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </aside>
      </section>
    </div>
  );
}