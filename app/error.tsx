"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="max-w-3xl mx-auto px-6 py-32 text-center">
      <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-violet uppercase">Something went wrong</span>
      <h1 className="text-4xl font-semibold text-foreground mt-3 mb-4">We hit an unexpected error.</h1>
      <p className="text-slate max-w-md mx-auto mb-10">Please try again. If the problem continues, let us know.</p>
      <div className="flex justify-center gap-4">
        <button onClick={reset} className="fold-tr btn-shine bg-blue hover:bg-violet text-white font-semibold px-7 py-3 transition-colors">Try Again</button>
        <Link href="/" className="fold-tr border border-surface-border hover:border-blue text-foreground font-semibold px-7 py-3 transition-colors">Go Home</Link>
      </div>
    </section>
  );
}