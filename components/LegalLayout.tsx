import UnderConstruction from "@/components/UnderConstruction";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <section className="bg-prism-gradient text-white">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-white/80 uppercase">Legal</span>
          <h1 className="text-4xl font-semibold mt-3">{title}</h1>
          <p className="text-white/80 mt-3 text-sm">Last updated: {updated}</p>
        </div>
      </section>
      <article className="max-w-3xl mx-auto px-6 py-16 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:text-slate [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:text-slate [&_ul]:mb-4 [&_a]:text-blue [&_a]:underline">
        <UnderConstruction>
          This document is a working version and will be finalised once our
          company registration is complete.
        </UnderConstruction>
        {children}
      </article>
    </div>
  );
}