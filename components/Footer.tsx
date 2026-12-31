import Link from "next/link";
import Logo from "@/components/Logo";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] text-white mt-24">
      <div className="h-px bg-gradient-to-r from-blue via-violet to-cyan" />
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Logo onDark variant="stacked" className="h-24 w-auto" />
          <p className="text-sm text-white/60 mt-4 max-w-xs">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-semibold mb-3 text-white text-sm tracking-wide">Quick Links</h2>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="font-semibold mb-3 text-white text-sm tracking-wide">Legal</h2>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold mb-3 text-white text-sm tracking-wide">Contact</h2>
          <ul className="space-y-2 text-sm text-white/60">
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

      <div className="border-t border-white/10 text-center text-xs text-white/60 py-5">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}