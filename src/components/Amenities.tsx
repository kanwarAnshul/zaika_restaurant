"use client";

import { useEffect, useRef, useState } from "react";

const amenities = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Private Dining",
    titleHindi: "निजी भोज",
    description: "Intimate private rooms for celebrations, adorned with Mughal-inspired decor and dedicated service.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    title: "Masala Room",
    titleHindi: "मसाला कक्ष",
    description: "Watch our chefs grind fresh spices daily in our open masala room — a sensory journey.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    title: "Tandoor Theatre",
    titleHindi: "तंदूर थिएटर",
    description: "A front-row seat to the ancient art of clay oven cooking, right at your table.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Thali Experience",
    titleHindi: "थाली अनुभव",
    description: "A grand 24-course royal thali served on pure silver, featuring regional treasures of India.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Valet Service",
    titleHindi: "वैलेट सेवा",
    description: "Complimentary premium valet service. Your comfort begins the moment you arrive.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Chai Lounge",
    titleHindi: "चाय लाउंज",
    description: "Pre or post-dinner artisan chai from our collection of 40+ rare Indian tea blends.",
  },
];

export default function Amenities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-20 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px] bg-gold/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-20 left-0 w-40 h-40 sm:w-56 sm:h-56 lg:w-[300px] lg:h-[300px] bg-saffron/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              The Experience
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            Our <span className="text-gradient-gold italic">Experiences</span>
          </h2>
          <p className="font-hindi text-gold/30 text-lg mt-2">अनुभव</p>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm sm:text-[15px]">
            Every detail at Zaika has been thoughtfully designed to transport you
            to the grand courts of Indian royalty.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {amenities.map((amenity, index) => (
            <div
              key={amenity.title}
              className={`group relative bg-primary/50 border border-gold/8 p-7 sm:p-9 transition-all duration-600 hover:border-gold/25 hover:bg-primary/70 hover:shadow-xl hover:shadow-gold/5 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold/50 group-hover:text-gold group-hover:border-gold/40 transition-all duration-400 flex-shrink-0">
                  {amenity.icon}
                </div>
                <div>
                  <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-cream group-hover:text-gold transition-colors duration-300">
                    {amenity.title}
                  </h3>
                  <span className="font-hindi text-gold/30 text-xs">{amenity.titleHindi}</span>
                  <p className="mt-3 text-cream/40 text-sm leading-relaxed font-light">
                    {amenity.description}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold/50 to-transparent group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
