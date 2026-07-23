"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const testimonials = [
  {
    name: "Priya Malhotra",
    role: "Food Editor, Vogue India",
    rating: 5,
    text: "Zaika isn't just a restaurant — it's a pilgrimage for anyone who believes in the power of Indian cuisine. Every dish tells a story of heritage, passion, and an unwavering commitment to perfection.",
    occasion: "Dining Review",
  },
  {
    name: "Rajesh Khanna",
    role: "Industrialist & Philanthropist",
    rating: 5,
    text: "We hosted our daughter's wedding dinner at Zaika and it exceeded every expectation. The Raan-e-Zaika was the star of the evening. Guests are still raving about it months later.",
    occasion: "Wedding Celebration",
  },
  {
    name: "Ananya Sharma",
    role: "Michelin Guide Inspector",
    rating: 5,
    text: "In twenty years of reviewing restaurants across the globe, Zaika stands alone in its ability to honour tradition while pushing culinary boundaries. A deserving three-star establishment.",
    occasion: "Official Review",
  },
  {
    name: "Vikram Patel",
    role: "CEO, Spice Route Ventures",
    rating: 5,
    text: "The Tandoor Theatre experience is unlike anything I've witnessed. Watching Chef Rathore's team craft each dish with such reverence for the ancient techniques — it's dining as theatre.",
    occasion: "Corporate Dinner",
  },
  {
    name: "Maya Reddy",
    role: "Travel & Lifestyle Blogger",
    rating: 5,
    text: "From the moment you walk through the doors, you're transported to another era. The Biryani alone is worth the journey — perfectly spiced, impossibly fragrant, and presented like a jewel.",
    occasion: "First Visit",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 6000);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, goToNext]);

  const renderStars = (count: number) =>
    Array.from({ length: count }, (_, i) => (
      <svg key={i} className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary-light overflow-hidden"
    >
      <div className="absolute inset-0 mandala-pattern opacity-15" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-40 right-20 w-32 h-32 sm:w-48 sm:h-48 lg:w-60 lg:h-60 bg-gold/3 rounded-full blur-[120px]" />
      <div className="absolute bottom-40 left-20 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-maroon/3 rounded-full blur-[130px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Guest Voices
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            What They <span className="text-gradient-gold italic">Say</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative min-h-[340px] sm:min-h-[300px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0 scale-100"
                    : index < currentIndex
                    ? "opacity-0 -translate-x-16 scale-95"
                    : "opacity-0 translate-x-16 scale-95"
                }`}
              >
                <div className="text-center max-w-4xl mx-auto px-4 sm:px-8">
                  <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 rounded-full flex items-center justify-center bg-gold/5">
                    <svg className="w-7 h-7 text-gold/50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  <div className="flex justify-center gap-1 mb-6">
                    {renderStars(testimonial.rating)}
                  </div>

                  <blockquote className="font-cormorant text-lg sm:text-xl md:text-2xl italic text-cream/80 leading-relaxed mb-8">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>

                  <div className="gold-divider-long mx-auto mb-6" />

                  <div className="flex flex-col items-center gap-2">
                    <p className="font-cormorant text-lg font-bold text-gold">
                      {testimonial.name}
                    </p>
                    <p className="text-cream/40 text-sm tracking-wider">
                      {testimonial.role}
                    </p>
                    <p className="text-cream/25 text-[10px] tracking-[0.25em] uppercase mt-1">
                      {testimonial.occasion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={goToPrev}
              className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/50 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-400 ${
                    index === currentIndex
                      ? "w-8 h-1.5 bg-gold"
                      : "w-1.5 h-1.5 bg-gold/20 hover:bg-gold/40 rounded-full"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold/50 hover:text-gold hover:border-gold/50 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
