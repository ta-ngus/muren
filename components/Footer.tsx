import Link from "next/link";
import Spotlight from "@/components/Spotlight";
import Logo from "@/components/Logo";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <Spotlight className="w-full overflow-hidden bg-charcoal text-white mt-20">
      <div className="absolute -bottom-16 right-10 w-64 h-64 bg-violet/20 rounded-full glow-orb" />
      <div className="relative max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <Logo onDark />
          <p className="text-sm text-white/70 mt-4">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-semibold mb-2 text-cyan text-base">Quick Links</h2>
          <ul className="space-y-1 text-sm text-white/80">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="font-semibold mb-2 text-cyan text-base">Legal</h2>
          <ul className="space-y-1 text-sm text-white/80">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold mb-2 text-cyan text-base">Contact</h2>
          <ul className="space-y-1 text-sm text-white/80">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors break-all">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.location}</li>
            {siteConfig.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 text-center text-xs text-white/50 py-4">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </Spotlight>
  );
}