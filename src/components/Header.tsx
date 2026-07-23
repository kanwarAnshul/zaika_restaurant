"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const currentPath = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? "bg-primary/95 backdrop-blur-xl shadow-2xl shadow-black/30 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex flex-col items-start group relative" onClick={() => setIsMobileOpen(false)}>
              <div className="absolute -inset-3 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="font-cormorant text-2xl md:text-3xl font-bold tracking-wider text-gold transition-colors group-hover:text-gold-light relative">
                ZAIKA
              </span>
              <span className="font-cormorant text-[9px] md:text-[10px] tracking-[0.35em] text-cream/50 -mt-1 uppercase relative">
                The Royal Kitchen
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
                    currentPath === link.href
                      ? "text-gold"
                      : "text-cream/60 hover:text-gold"
                  }`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-500 ${
                      currentPath === link.href ? "w-8" : "w-0"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-6">
              <a href="tel:+919876543210" className="text-[11px] text-cream/40 hover:text-gold transition-colors tracking-[0.15em] font-medium">
                +91 98765 43210
              </a>
              <Link
                href="/reservations"
                className="relative px-7 py-2.5 bg-gold text-primary text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20 group overflow-hidden"
                onClick={() => setIsMobileOpen(false)}
              >
                <span className="relative z-10">Reserve</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </div>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden flex flex-col gap-[5px] p-2 group"
              aria-label="Toggle menu"
            >
              <span className={`w-6 h-[1.5px] bg-gold transition-all duration-400 origin-center ${isMobileOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
              <span className={`w-4 h-[1.5px] bg-gold transition-all duration-400 ${isMobileOpen ? "opacity-0 scale-0" : ""}`} />
              <span className={`w-6 h-[1.5px] bg-gold transition-all duration-400 origin-center ${isMobileOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-primary/98 backdrop-blur-2xl" onClick={() => setIsMobileOpen(false)} />
        <nav className={`absolute inset-0 flex flex-col items-center justify-center gap-6 transition-all duration-600 ${isMobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="font-cormorant text-[10px] tracking-[0.4em] text-gold/40 uppercase mb-4">Navigate</div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-cormorant text-3xl tracking-widest transition-all duration-300 ${
                currentPath === link.href ? "text-gold" : "text-cream/50 hover:text-gold"
              }`}
              onClick={() => setIsMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="gold-divider-wide my-4" />
          <Link
            href="/reservations"
            className="mt-2 px-10 py-3.5 bg-gold text-primary text-sm font-bold tracking-[0.2em] uppercase transition-all duration-400 hover:bg-gold-light"
            onClick={() => setIsMobileOpen(false)}
          >
            Reserve a Table
          </Link>
          <a href="tel:+919876543210" className="text-xs text-cream/30 tracking-[0.15em] mt-2">+91 98765 43210</a>
        </nav>
      </div>
    </>
  );
}
