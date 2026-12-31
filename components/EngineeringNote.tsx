import Reveal from "@/components/Reveal";

export default function EngineeringNote() {
  return (
    <section className="bg-charcoal text-white py-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-12">
        <Reveal direction="left" className="md:col-span-2">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase text-cyan mb-3">
            How we think
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            Built with Engineering at the Core
          </h2>
        </Reveal>
        <div className="md:col-span-3 space-y-6 text-lg text-white/75 leading-relaxed">
          <Reveal direction="right">
            <p>
              Our approach goes beyond creating attractive digital interfaces. We focus on understanding business
              challenges and engineering solutions that address real operational needs.
            </p>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <p>
              From application architecture and database development to system integrations and deployment, we place
              emphasis on functionality, reliability, security and scalability.
            </p>
          </Reveal>
          <Reveal direction="right" delay={200}>
            <p>
              Every solution is approached with a commitment to thoughtful engineering, continuous improvement and
              practical results.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}