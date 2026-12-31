"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-surface-border shadow-sm"
          : "bg-background border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex shrink-0 items-center" aria-label="MetricForge Technologies home">
          <Logo className="h-7 sm:h-9 lg:h-10 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative text-foreground font-medium text-sm tracking-wide after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-blue after:transition-all after:duration-300 ${
                isActive(link.href) ? "after:w-full" : "after:w-0 hover:after:w-full"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact#quote"
            className="fold-tr btn-shine bg-blue hover:bg-violet text-white text-sm font-semibold px-5 py-2.5 transition-colors"
          >
            Get a Quote
          </Link>
          <ThemeToggle />
        </nav>

        <div className="lg:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            className="text-foreground text-xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden flex flex-col gap-4 px-6 pb-5 bg-background border-t border-surface-border" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`font-medium transition-colors hover:text-blue ${isActive(link.href) ? "text-blue" : "text-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact#quote"
            onClick={() => setOpen(false)}
            className="fold-tr bg-blue text-center text-white font-semibold px-5 py-3"
          >
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}