import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function VideoBand({
  video,
  eyebrow,
  title,
  text,
  href,
  cta,
}: {
  video: string;
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-charcoal via-[#14213d] to-charcoal text-white">
      <video
        className="hero-video absolute inset-0 -z-10 hidden h-full w-full object-cover opacity-50 md:block"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={video} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/80 to-transparent" />
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan mb-4">{eyebrow}</p>
          <h2 className="text-3xl md:text-5xl font-semibold max-w-2xl leading-tight">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/80 leading-relaxed">{text}</p>
          <Link href={href} className="mt-8 inline-block font-semibold text-cyan hover:text-white transition-colors">
            {cta} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}