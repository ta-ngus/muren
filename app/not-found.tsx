import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-32 text-center">
      <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-blue uppercase">Error 404</span>
      <h1 className="text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-4">This page doesn&apos;t exist.</h1>
      <p className="text-slate max-w-md mx-auto mb-10">
        The link may be broken or the page may have moved. Let&apos;s get you back on track.
      </p>
      <div className="flex justify-center gap-4">
        <Link href="/" className="fold-tr btn-shine bg-charcoal hover:bg-charcoal-light text-white font-semibold px-7 py-3 transition-colors">Go Home</Link>
        <Link href="/contact" className="fold-tr border border-surface-border hover:border-blue text-foreground font-semibold px-7 py-3 transition-colors">Contact Us</Link>
      </div>
    </section>
  );
}