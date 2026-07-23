"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const highlights = [
  { name: "Biryani-e-Khaas", price: "1,400", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=85", category: "Signature", desc: "Dum-cooked basmati, saffron, rose water, caramelised onions" },
  { name: "Galouti Kebab", price: "850", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&q=85", category: "Starters", desc: "Melt-in-your-mouth minced lamb, royal Awadhi spices" },
  { name: "Murgh Makhani", price: "950", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500&q=85", category: "Main Course", desc: "Tandoori chicken in butter-tomato gravy, fenugreek" },
  { name: "Raan-e-Zaika", price: "2,800", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=85", category: "Royal", desc: "Whole leg of lamb, 48-hour marination, Lucknowi spices" },
  { name: "Tandoori Jhinga", price: "1,200", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=85", category: "Seafood", desc: "Tiger prawns in saffron yogurt, chargrilled clay oven" },
  { name: "Gulab Jamun Brulee", price: "480", image: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=500&q=85", category: "Dessert", desc: "Caramelised gulab jamun, vanilla custard, rose syrup" },
];

export default function HomeMenuPreview() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.05 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 bg-primary-light overflow-hidden">
      <div className="absolute inset-0 mandala-pattern opacity-15" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold/40" />
              <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">From Our Kitchen</span>
              <span className="w-8 h-[1px] bg-gold/40" />
            </div>
            <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-cream">
              Chef&apos;s <span className="text-gradient-gold italic">Highlights</span>
            </h2>
          </div>
          <Link href="/menu" className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-gold/60 hover:text-gold text-[11px] font-bold tracking-[0.2em] uppercase transition-colors group">
            <span>View Full Menu</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {highlights.map((item, i) => (
            <div key={item.name} className={`group relative overflow-hidden border border-gold/8 hover:border-gold/25 transition-all duration-700 bg-primary/40 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.2em] uppercase text-gold bg-primary/70 backdrop-blur-sm px-3 py-1 border border-gold/30 font-semibold">{item.category}</span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-cream group-hover:text-gold transition-colors">{item.name}</h3>
                  <span className="font-cormorant text-xl font-bold text-gold flex-shrink-0">₹{item.price}</span>
                </div>
                <p className="text-cream/40 text-sm mt-2 font-light leading-relaxed">{item.desc}</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
