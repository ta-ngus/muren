import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Spotlight from "@/components/Spotlight";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell us about your project. ${siteConfig.name} builds websites, AI automation, fintech and enterprise software.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div>
      <Spotlight className="overflow-hidden bg-prism-gradient text-white">
        <div className="absolute -top-10 -right-10 w-56 h-56 bg-white/10 fold-tr animate-drift" />
        <div className="absolute top-10 right-16 w-48 h-48 bg-cyan/20 rounded-full glow-orb animate-drift" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <Reveal>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-white/80 uppercase">Get in touch</span>
            <h1 className="text-4xl md:text-5xl font-semibold mt-3 mb-4">Let&apos;s talk about your next project.</h1>
          </Reveal>
        </div>
      </Spotlight>

      <section className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3">
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>

        <div className="md:col-span-2">
          <Reveal delay={150}>
            <div className="fold-tr bg-charcoal text-white p-8 sticky top-24">
              <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-cyan uppercase">Not sure where to start?</span>
              <h2 className="text-xl font-semibold mt-3 mb-3">Book a free consultation</h2>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Talk through your idea or challenge with our team, no commitment required. We&apos;ll help you figure out the right approach before any work begins.
              </p>
              <a
                href={`mailto:${siteConfig.email}?subject=Consultation%20Request`}
                className="fold-tr btn-shine bg-gradient-to-r from-blue to-violet hover:opacity-90 text-white font-semibold px-6 py-3 transition-opacity inline-block text-sm"
              >
                Schedule a Call
              </a>
              <p className="text-white/50 text-xs mt-6">Or email us directly: {siteConfig.email}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}