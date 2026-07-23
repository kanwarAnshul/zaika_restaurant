"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function HomeFeatured() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 bg-primary overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute inset-0 ikat-pattern opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Why Choose Us</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            The Zaika <span className="text-gradient-gold italic">Promise</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            { icon: "01", title: "Seven Generations", desc: "Secret recipes passed down through seven generations of royal cooks from the courts of Lucknow.", link: "/about" },
            { icon: "02", title: "300+ Spice Recipes", desc: "Our masala room houses over 300 hand-blended spice mixes, each with a story spanning centuries.", link: "/menu" },
            { icon: "03", title: "Live Tandoor Kitchen", desc: "Watch our master tandoor chefs craft breads and meats over live charcoal flames.", link: "/experience" },
          ].map((item, i) => (
            <Link key={item.title} href={item.link} className={`group relative p-8 sm:p-10 border border-gold/10 bg-primary/50 hover:border-gold/30 hover:bg-primary/70 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 150}ms` }}>
              <span className="font-cormorant text-5xl font-bold text-gold/15 group-hover:text-gold/30 transition-colors">{item.icon}</span>
              <h3 className="font-cormorant text-2xl font-bold text-cream mt-4 group-hover:text-gold transition-colors">{item.title}</h3>
              <p className="text-cream/40 text-sm mt-3 font-light leading-relaxed">{item.desc}</p>
              <div className="mt-5 flex items-center gap-2 text-gold/50 group-hover:text-gold text-[11px] font-bold tracking-[0.2em] uppercase transition-colors">
                <span>Discover</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
