"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function HomeContactCTA() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=1920&q=80')" }} />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="absolute inset-0 mandala-pattern opacity-10" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Visit Us</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            Your Table <span className="text-gradient-gold italic">Awaits</span>
          </h2>
          <div className="gold-divider mx-auto mt-6 mb-8" />
          <p className="text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm sm:text-[15px] leading-relaxed mb-10">
            42, Breach Candy Road, Cumballa Hill, Mumbai 400026. Open for lunch and dinner, seven days a week.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link href="/reservations" className="group relative px-10 py-4 bg-gold text-primary font-bold text-[11px] tracking-[0.25em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/25 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                <span>Reserve Now</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
            <Link href="/contact" className="px-10 py-4 border border-cream/20 text-cream/80 font-semibold text-[11px] tracking-[0.25em] uppercase transition-all duration-500 hover:border-gold hover:text-gold">
              View Contact
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-cream/30 text-xs tracking-wider">
            <a href="tel:+919876543210" className="hover:text-gold transition-colors">+91 98765 43210</a>
            <span className="w-1 h-1 bg-gold/30 rounded-full" />
            <a href="mailto:reservations@zaikatheroyalkitchen.com" className="hover:text-gold transition-colors">reservations@zaikatheroyalkitchen.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
