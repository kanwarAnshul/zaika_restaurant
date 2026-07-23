"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => { setIsLoaded(true); }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=85')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-primary/40" />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-saffron/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px] bg-gold/3 rounded-full blur-[120px]" />
      </div>
      <div className="absolute inset-0 mandala-pattern opacity-30" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[280px] h-[280px] md:w-[450px] md:h-[450px] border border-gold/8 rounded-full animate-rotate-slow" />
        <div className="absolute w-[380px] h-[380px] md:w-[600px] md:h-[600px] border border-gold/5 rounded-full animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "40s" }} />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-3 mb-6 sm:mb-8">
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold/70 text-[10px] sm:text-xs tracking-[0.5em] uppercase font-montserrat">Est. 1987 · Mumbai</span>
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-gold/60" />
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-400 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-bold leading-[0.9] tracking-tight">
            <span className="block text-cream">Zaika</span>
            <span className="block text-gradient-gold text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic tracking-wider mt-2">The Royal Kitchen</span>
          </h1>
        </div>

        <div className={`transition-all duration-1000 delay-600 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center justify-center gap-4 my-8 sm:my-10">
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-gold/50" />
            <svg className="w-4 h-4 text-gold/60 animate-rotate-slow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3.09 6.26L22 7.27l-5 4.87 1.18 6.88L12 15.4l-6.18 3.62L7 12.14 2 7.27l6.91-1.01L12 0z" /></svg>
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-gold/50" />
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-800 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-cormorant text-cream/60 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed tracking-wide font-light italic">
            Where the grandeur of Mughal courts meets modern culinary artistry. A symphony of spices, a celebration of heritage.
          </p>
        </div>

        <div className={`mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 transition-all duration-1000 delay-[1000ms] ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <Link href="/reservations" className="group relative px-10 sm:px-12 py-4 bg-gold text-primary font-bold text-[11px] sm:text-xs tracking-[0.25em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/25 overflow-hidden">
            <span className="relative z-10 flex items-center gap-3">
              <span>Reserve Your Table</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
          <Link href="/menu" className="px-10 sm:px-12 py-4 border border-cream/20 text-cream/80 font-semibold text-[11px] sm:text-xs tracking-[0.25em] uppercase transition-all duration-500 hover:border-gold hover:text-gold hover:bg-gold/5 backdrop-blur-sm">
            Explore Menu
          </Link>
        </div>
      </div>

      <div className={`absolute bottom-10 sm:bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-1000 delay-[1400ms] ${isLoaded ? "opacity-100" : "opacity-0"}`}>
        <span className="text-cream/30 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-gold/50 to-transparent animate-scroll-indicator" />
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-8 hidden lg:block">
        <div className="flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-gold/30" />
          <span className="text-gold/30 text-[9px] tracking-[0.2em] font-montserrat" style={{ writingMode: "vertical-rl" }}>Since 1987</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-gold/30 to-transparent" />
        </div>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 hidden lg:block">
        <div className="flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-gold/30" />
          <span className="text-gold/30 text-[9px] tracking-[0.2em] font-montserrat" style={{ writingMode: "vertical-rl" }}>Mumbai, India</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-gold/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
