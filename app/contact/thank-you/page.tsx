import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-32 text-center">
      <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-emerald/15 text-emerald flex items-center justify-center" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12l5 5 9-10" />
        </svg>
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">Thank you, we&apos;ve got your message.</h1>
      <p className="text-slate mb-3">
        A confirmation is on its way to your inbox. We&apos;ll review your enquiry and reply by email.
      </p>
      <p className="text-slate text-sm mb-10">
        Don&apos;t see it? Check your spam folder or write to {siteConfig.email}.
      </p>
      <Link href="/" className="fold-tr btn-shine bg-charcoal hover:bg-charcoal-light text-white font-semibold px-8 py-3 transition-colors inline-block">
        Back to Home
      </Link>
    </section>
  );
}