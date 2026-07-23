"use client";

import { useEffect, useRef, useState } from "react";

const hours = [
  { day: "Monday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Tuesday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Wednesday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Thursday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:30 PM" },
  { day: "Friday", time: "12:00 PM – 3:30 PM, 6:00 PM – 12:00 AM" },
  { day: "Saturday", time: "12:00 PM – 3:30 PM, 6:00 PM – 12:00 AM" },
  { day: "Sunday", time: "11:00 AM – 4:00 PM (Brunch), 6:00 PM – 11:00 PM" },
];

const socialLinks = [
  {
    name: "Instagram",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "Facebook",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "Twitter",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "#",
  },
  {
    name: "Zomato",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.5 14.5c0 .828-.672 1.5-1.5 1.5h-2v2c0 .828-.672 1.5-1.5 1.5S11 18.828 11 18v-2h-2c-.828 0-1.5-.672-1.5-1.5S8.172 13 9 13h2v-2c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5v2h2c.828 0 1.5.672 1.5 1.5z" />
      </svg>
    ),
    href: "#",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [todayIndex] = useState(() => {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1;
  });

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
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-40 left-10 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-saffron/3 rounded-full blur-[130px]" />
      <div className="absolute bottom-40 right-10 w-32 h-32 sm:w-48 sm:h-48 lg:w-60 lg:h-60 bg-maroon/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Visit Us
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            <span className="text-gradient-gold italic">Find</span> Us
          </h2>
          <div className="gold-divider mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-16"
            }`}
          >
            <div className="relative overflow-hidden h-[320px] sm:h-[420px] lg:h-full lg:min-h-[520px] border border-gold/15">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.2617606498!2d72.825833!3d19.017656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d9c0b0b0b0b0%3A0xb0b0b0b0b0b0b0b0!2sBreach+Candy%2C+Cumballa+Hill%2C+Mumbai%2C+Maharashtra+400026!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(70%) sepia(25%) hue-rotate(340deg) brightness(0.75) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zaika Restaurant location in Breach Candy, Mumbai"
              />
              <div className="absolute inset-0 border border-gold/10 pointer-events-none" />
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-16"
            }`}
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-cream mb-6">
                  Visit Us
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:border-gold/50 transition-colors">
                      <svg className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Address</p>
                      <p className="text-cream/50 text-sm mt-1 leading-relaxed">
                        42, Breach Candy Road, Cumballa Hill<br />
                        Mumbai, Maharashtra 400026<br />
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:border-gold/50 transition-colors">
                      <svg className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Phone</p>
                      <a href="tel:+919876543210" className="text-cream/50 text-sm mt-1 hover:text-gold transition-colors block">
                        +91 98765 43210
                      </a>
                      <a href="tel:+912223456789" className="text-cream/50 text-sm hover:text-gold transition-colors block">
                        +91 22 2345 6789
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:border-gold/50 transition-colors">
                      <svg className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm">Email</p>
                      <a href="mailto:reservations@zaikatheroyalkitchen.com" className="text-cream/50 text-sm mt-1 hover:text-gold transition-colors">
                        reservations@zaikatheroyalkitchen.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gold/10 pt-8">
                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-cream mb-6">
                  Opening Hours
                </h3>
                <div className="space-y-1">
                  {hours.map((item, index) => (
                    <div
                      key={item.day}
                      className={`flex justify-between items-center py-2.5 ${
                        index === todayIndex
                          ? "text-gold bg-gold/5 px-3 -mx-3"
                          : "text-cream/50"
                      }`}
                    >
                      <span className="text-sm tracking-wider font-medium">
                        {item.day}
                        {index === todayIndex && (
                          <span className="ml-2 text-[9px] tracking-[0.2em] uppercase text-gold/70 bg-gold/10 px-2 py-0.5">
                            Today
                          </span>
                        )}
                      </span>
                      <span className="text-xs sm:text-sm font-light text-right">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gold/10 pt-8">
                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-cream mb-6">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="w-11 h-11 border border-gold/20 flex items-center justify-center text-gold/40 hover:text-gold hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
                      aria-label={link.name}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
