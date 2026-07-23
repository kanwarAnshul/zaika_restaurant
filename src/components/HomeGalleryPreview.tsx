"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const previewImages = [
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=85", alt: "Butter Chicken", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=85", alt: "Royal Thali", span: "col-span-1 row-span-2" },
  { src: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=85", alt: "Restaurant Interior", span: "col-span-2 row-span-1" },
  { src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=85", alt: "Naan Bread", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=85", alt: "Tandoori Platter", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=400&q=85", alt: "Desserts", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=85", alt: "Chicken Curry", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=85", alt: "Fine Dining Setting", span: "col-span-1 row-span-1" },
];

export default function HomeGalleryPreview() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.05 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 lg:py-40 bg-primary overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Visual Journey</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-cream">
            A Feast for the <span className="text-gradient-gold italic">Eyes</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[200px]">
          {previewImages.map((img, i) => (
            <div key={i} className={`group relative overflow-hidden border border-gold/8 cursor-pointer ${img.span} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 60}ms`, transitionDuration: "0.7s" }}>
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gold text-xs tracking-wider font-semibold">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-10 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          <Link href="/gallery" className="inline-flex items-center gap-3 px-10 py-3.5 border border-gold/30 text-gold text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-400 hover:bg-gold/10 hover:border-gold group">
            <span>View Full Gallery</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
