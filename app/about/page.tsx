import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ImageReveal from "@/components/ImageReveal";
import PageHero from "@/components/PageHero";
import EngineeringNote from "@/components/EngineeringNote";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about MetricForge Technologies: a product company and technology partner building secure, scalable, AI-driven software.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow={`About ${siteConfig.name}`}
        title="Technology built for meaningful, lasting impact."
        image="/images/about.jpg"
      />

      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-3 space-y-6 text-lg text-slate leading-relaxed">
          <Reveal direction="left">
            <p>
              {siteConfig.name} is a technology company focused on designing, building, and delivering intelligent
              digital solutions that solve real-world challenges through software, artificial intelligence, and
              innovation. We develop scalable products and technology solutions that improve efficiency, simplify
              complex processes, and enable organizations to embrace digital transformation.
            </p>
          </Reveal>
          <Reveal direction="left" delay={100}>
            <p>
              Founded with a vision to create technology that delivers meaningful impact, we combine modern software
              engineering principles with emerging technologies to develop secure, reliable, and user-centered
              solutions. Every product is built with a strong emphasis on quality, scalability, usability, and
              long-term value.
            </p>
          </Reveal>
          <Reveal direction="left" delay={200}>
            <p>
              We operate as both a product company and a technology partner. Alongside developing our own portfolio
              of software products, we provide custom software development services for organizations seeking
              innovative digital solutions tailored to their unique operational needs.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-2 md:sticky md:top-28">
          <ImageReveal from="right" className="aspect-[4/5] fold-tr bg-surface">
            <Image
              src="/images/about.jpg"
              alt="Team collaborating on a software project"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover dark:brightness-90 transition-transform duration-700 group-hover:scale-105"
            />
          </ImageReveal>
        </div>
      </section>

      <EngineeringNote />

      <section className="bg-surface py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 md:divide-x divide-surface-border gap-12 md:gap-0">
          <Reveal direction="left">
            <div className="md:pr-12">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-blue mb-3">Where we look</p>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Our Focus</h2>
              <p className="text-slate leading-relaxed">
                Driven by continuous learning and innovation, we actively explore advancements in artificial
                intelligence, cloud computing, intelligent automation, enterprise software, data engineering, and
                emerging digital technologies.
              </p>
            </div>
          </Reveal>
          <Reveal direction="right" delay={150}>
            <div className="md:pl-12">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-violet mb-3">Where we&apos;re going</p>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h2>
              <p className="text-slate leading-relaxed">
                As we grow, our mission remains constant: to transform innovative ideas into powerful technology
                products that create lasting value for organizations, communities, and industries around the world.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}