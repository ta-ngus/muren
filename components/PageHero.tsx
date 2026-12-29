import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  video,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  video?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      {video && (
        <video
          className="hero-video absolute inset-0 -z-10 hidden h-full w-full object-cover md:block"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={video} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/75 to-charcoal/50" />
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <Reveal>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan mb-4">
            {eyebrow}
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] max-w-3xl">{title}</h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg text-white/80 leading-relaxed">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}