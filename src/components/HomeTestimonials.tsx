"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const testimonials = [
  { name: "Priya Malhotra", role: "Food Editor, Vogue India", text: "Zaika isn't just a restaurant — it's a pilgrimage for anyone who believes in the power of Indian cuisine." },
  { name: "Rajesh Khanna", role: "Industrialist", text: "We hosted our daughter's wedding dinner at Zaika and it exceeded every expectation." },
  { name: "Ananya Sharma", role: "Michelin Guide Inspector", text: "In twenty years of reviewing restaurants, Zaika stands alone in its ability to honour tradition while pushing boundaries." },
];

export default function HomeTestimonials() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 bg-primary overflow-hidden">
      <div className="absolute inset-0 mandala-pattern opacity-10" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Guest Voices</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-cream">
            What They <span className="text-gradient-gold italic">Say</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div className={`relative min-h-[220px] transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {testimonials.map((t, i) => (
            <div key={i} className={`absolute inset-0 text-center transition-all duration-700 ${i === active ? "opacity-100 translate-x-0" : i < active ? "opacity-0 -translate-x-12" : "opacity-0 translate-x-12"}`}>
              <svg className="w-6 h-6 text-gold/30 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <blockquote className="font-cormorant text-lg sm:text-xl md:text-2xl italic text-cream/70 leading-relaxed mb-6 max-w-3xl mx-auto">&ldquo;{t.text}&rdquo;</blockquote>
              <div className="gold-divider-long mx-auto mb-4" />
              <p className="font-cormorant text-lg font-bold text-gold">{t.name}</p>
              <p className="text-cream/40 text-xs tracking-wider mt-1">{t.role}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} className={`transition-all duration-400 ${i === active ? "w-8 h-1.5 bg-gold" : "w-1.5 h-1.5 bg-gold/20 hover:bg-gold/40 rounded-full"}`} aria-label={`Testimonial ${i + 1}`} />
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <Link href="/contact" className="inline-flex items-center gap-3 px-10 py-3.5 bg-gold text-primary text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/20 group">
            <span>Reserve Your Table</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
