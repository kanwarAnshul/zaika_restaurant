"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary overflow-hidden"
    >
      <div className="absolute inset-0 ikat-pattern opacity-40" />

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="absolute top-40 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px] bg-saffron/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-40 left-0 w-40 h-40 sm:w-56 sm:h-56 lg:w-[300px] lg:h-[300px] bg-maroon/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-24 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Our Heritage
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            A Legacy of <span className="text-gradient-gold italic">Royal</span>{" "}
            <span className="text-cream">Flavours</span>
          </h2>
          <div className="gold-divider mx-auto mt-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`relative transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/10 via-saffron/5 to-transparent opacity-60" />
              <div className="relative overflow-hidden luxury-border">
                <img
                  src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=85"
                  alt="Master Chef crafting traditional Indian cuisine"
                  className="w-full h-[420px] sm:h-[520px] object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full border-2 border-gold/40 overflow-hidden flex-shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1577219491135-ce3961c8e5c8?w=200&q=80"
                        alt="Chef Vikram Rathore"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-cormorant text-lg font-bold text-cream">
                        Chef Vikram Rathore
                      </p>
                      <p className="text-gold/60 text-xs tracking-wider">
                        Executive Chef & Founder
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-primary/90 border border-gold/30 px-5 py-4 backdrop-blur-sm">
                <p className="font-cormorant text-4xl sm:text-5xl font-bold text-gold">
                  37
                </p>
                <p className="text-cream/50 text-[10px] tracking-[0.2em] uppercase mt-1">
                  Years of Heritage
                </p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-16"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="font-hindi text-gold/40 text-sm">ज़ायका</span>
              <span className="w-12 h-[1px] bg-gold/30" />
            </div>

            <h3 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-6 leading-tight">
              Where Mughal Courts
              <span className="block text-gradient-gold italic">Meet Modern Art</span>
            </h3>

            <div className="space-y-5 text-cream/60 font-light leading-relaxed tracking-wide text-sm sm:text-[15px]">
              <p>
                Born from the ancient kitchens of the Mughal era, Zaika carries forward
                a culinary tradition that has delighted royalty for centuries. Our journey
                began in 1987 when Chef Vikram Rathore inherited secret recipes passed
                down through seven generations of royal cooks.
              </p>
              <p>
                Every dish at Zaika is a masterpiece — slow-cooked in hand-beaten copper
                vessels, seasoned with freshly ground spices from our own masala room,
                and finished with saffron threads sourced directly from the valleys of
                Kashmir.
              </p>
              <p>
                From our live tandoor kitchen to our curated collection of over 300
                Indian wines and spirits, every detail has been thoughtfully designed to
                transport you to the grand courts of the Mughal Empire.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { number: "300+", label: "Spice Recipes" },
                { number: "7th", label: "Gen. Recipes" },
                { number: "50K+", label: "Guests Yearly" },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-left group">
                  <p className="font-cormorant text-2xl sm:text-3xl font-bold text-gold group-hover:text-gold-light transition-colors">
                    {stat.number}
                  </p>
                  <p className="text-cream/40 text-[10px] tracking-[0.15em] uppercase mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pl-6 border-l-2 border-gold/20">
              <p className="font-cormorant text-xl sm:text-2xl italic text-cream/70 leading-relaxed">
                &ldquo;In every grain of saffron, in every flame of the tandoor,
                lives the soul of a thousand years of culinary wisdom.&rdquo;
              </p>
              <p className="text-gold/50 text-xs tracking-[0.2em] mt-3 uppercase">
                — Chef Vikram Rathore
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
