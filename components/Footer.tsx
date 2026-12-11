import Image from "next/image";
import Spotlight from "@/components/Spotlight";

export default function Footer() {
  return (
    <Spotlight className="w-full overflow-hidden bg-charcoal text-white mt-20">
      <div className="absolute -bottom-16 right-10 w-64 h-64 bg-violet/20 rounded-full glow-orb" />
      <div className="relative max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <Image
            src="/logo.png"
            alt="Prism Systems"
            width={200}
            height={146}
            className="h-12 w-auto brightness-0 invert"
          />
          <p className="text-sm text-white/70 mt-3">
            Intelligent solutions. Real impact.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-cyan">Quick Links</h4>
          <ul className="space-y-1 text-sm text-white/80">
            <li><a href="/" className="hover:text-blue transition-colors">Home</a></li>
            <li><a href="/about" className="hover:text-blue transition-colors">About</a></li>
            <li><a href="/products" className="hover:text-blue transition-colors">Products</a></li>
            <li><a href="/contact" className="hover:text-blue transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2 text-cyan">Contact</h4>
          <ul className="space-y-1 text-sm text-white/80">
            <li>techkrypton65@gmail.com</li>
            <li>Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 text-center text-xs text-white/50 py-4">
        © {new Date().getFullYear()} Prism Systems. All rights reserved.
      </div>
    </Spotlight>
  );
}