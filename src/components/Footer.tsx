"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

const footerLinks = {
  dining: [
    { label: "Our Menu", href: "/menu" },
    { label: "Royal Thali", href: "/experience" },
    { label: "Tandoor Theatre", href: "/experience" },
    { label: "Chai Lounge", href: "/experience" },
    { label: "Reservations", href: "/reservations" },
  ],
  information: [
    { label: "Our Story", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
    { label: "Press & Media", href: "#" },
    { label: "Careers", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Accessibility", href: "#" },
    { label: "Sitemap", href: "#" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "Facebook",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "Twitter",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "#",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative bg-primary border-t border-gold/10">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute inset-0 mandala-pattern opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-16 sm:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block group">
                <span className="font-cormorant text-3xl font-bold tracking-wider text-gold group-hover:text-gold-light transition-colors">
                  ZAIKA
                </span>
                <span className="block font-cormorant text-[9px] sm:text-[10px] tracking-[0.35em] text-cream/40 -mt-0.5 uppercase">
                  The Royal Kitchen
                </span>
              </Link>
              <p className="mt-6 text-cream/40 text-sm leading-relaxed font-light">
                An exclusive fine dining destination where the grandeur of Mughal
                courts meets modern culinary artistry. Experience the soul of India.
              </p>
              <div className="mt-6 flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="w-10 h-10 border border-gold/15 flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-cormorant text-lg font-bold text-cream mb-6">
                Dining
              </h4>
              <ul className="space-y-3">
                {footerLinks.dining.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/40 text-sm hover:text-gold transition-colors duration-300 tracking-wide"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-cormorant text-lg font-bold text-cream mb-6">
                Information
              </h4>
              <ul className="space-y-3">
                {footerLinks.information.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/40 text-sm hover:text-gold transition-colors duration-300 tracking-wide"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-cormorant text-lg font-bold text-cream mb-6">
                Stay Connected
              </h4>
              <p className="text-cream/40 text-sm leading-relaxed font-light mb-6">
                Subscribe for exclusive offers, festival menus, and behind-the-scenes
                stories from our kitchen.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent border border-gold/15 text-cream py-3 px-4 text-sm tracking-wide outline-none transition-colors duration-300 placeholder:text-cream/25 focus:border-gold"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gold text-primary text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold-light"
                >
                  {isSubscribed ? "धन्यवाद!" : "Subscribe"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/25 text-xs tracking-wider text-center md:text-left">
              &copy; {new Date().getFullYear()} Zaika — The Royal Kitchen. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-cream/25 text-xs hover:text-cream/50 transition-colors tracking-wider"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
