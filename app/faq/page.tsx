import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import { faqs } from "@/lib/faq";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Answers to common questions about working with ${siteConfig.name}: projects, process, pricing, and how to get started.`,
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered."
        description="Everything you might want to know before getting in touch."
        image="/images/service-data.jpg"
      />

      <section className="max-w-4xl mx-auto px-6 py-24">
        <FaqList items={faqs} />
      </section>

      <section className="bg-surface py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl font-semibold text-foreground mb-4">Still have a question?</h2>
            <p className="text-slate max-w-xl mx-auto mb-8">
              Tell us about your project and we will reply by email.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact#quote" className="fold-tr btn-shine bg-blue hover:bg-violet text-white font-semibold px-8 py-4 transition-colors">
                Request a Quote
              </Link>
              <a href={`mailto:${siteConfig.email}`} className="fold-tr border border-surface-border hover:border-blue text-foreground font-semibold px-8 py-4 transition-colors">
                Email Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}