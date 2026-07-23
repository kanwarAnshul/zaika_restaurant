"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function HomeExperience() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 bg-primary-light overflow-hidden">
      <div className="absolute inset-0 mandala-pattern opacity-10" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Beyond Dining</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-cream">
            Signature <span className="text-gradient-gold italic">Experiences</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
          {[
            { image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=85", title: "Tandoor Theatre", titleHindi: "तंदूर थिएटर", desc: "Live clay oven cooking at your table." },
            { image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=85", title: "Royal Thali", titleHindi: "रॉयल थाली", desc: "24-course grand platter on silver." },
            { image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=85", title: "Chai Lounge", titleHindi: "चाय लाउंज", desc: "40+ rare Indian tea blends." },
          ].map((item, i) => (
            <Link key={item.title} href="/experience" className={`group relative overflow-hidden border border-gold/10 hover:border-gold/30 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="relative h-52 sm:h-64 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-hindi text-gold/40 text-xs">{item.titleHindi}</p>
                <h3 className="font-cormorant text-2xl font-bold text-cream group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-cream/40 text-sm mt-1 font-light">{item.desc}</p>
                <div className="mt-3 flex items-center gap-2 text-gold/50 group-hover:text-gold text-[10px] font-bold tracking-[0.2em] uppercase transition-colors">
                  <span>Explore</span>
                  <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
