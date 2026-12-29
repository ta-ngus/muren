import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

const strip = ["Software & Web", "AI & Automation", "Data & Analytics", "Cloud & Transformation"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      {/* Still image: shows instantly, on phones, and with reduced motion */}
      <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />

      <video
        className="hero-video absolute inset-0 -z-10 hidden h-full w-full object-cover md:block"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay keeps the text readable over any footage */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/30" />

      <div className="relative max-w-6xl mx-auto px-6 min-h-[80svh] flex flex-col py-16 md:py-20">
        <div className="flex-1 flex items-center">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan mb-5">
                {siteConfig.name}
              </p>
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
                Intelligent Solutions.
                <br />
                <span className="text-cyan">Real Impact.</span>
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-lg text-white/80 leading-relaxed">
                We design, build, and deliver intelligent digital solutions that solve real-world
                challenges through software, artificial intelligence, and innovation.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="fold-tr btn-shine bg-blue hover:bg-violet text-white font-semibold px-7 py-3 transition-colors"
                >
                  Explore What We Build
                </Link>
                <Link
                  href="/contact"
                  className="fold-tr border border-white/40 hover:border-white hover:bg-white/10 text-white font-semibold px-7 py-3 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-white/20 pt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm text-white/70">
          {strip.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}