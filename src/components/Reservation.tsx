"use client";

import { useEffect, useRef, useState, FormEvent } from "react";

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

const partySizes = ["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5 Guests", "6 Guests", "7 Guests", "8 Guests", "10+ Guests"];

const occasions = [
  "None",
  "Birthday Celebration",
  "Anniversary",
  "Business Dinner",
  "Date Night",
  "Engagement Party",
  "Family Gathering",
  "Festival Celebration",
  "Special Request",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function Reservation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "", email: "", phone: "", date: "", time: "",
    guests: "2 Guests", occasion: "None", message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split("T")[0];
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const inputClasses = (field: string) =>
    `w-full bg-transparent border-b ${
      errors[field] ? "border-red-500" : "border-gold/15 focus:border-gold"
    } text-cream py-3 px-1 text-sm tracking-wide outline-none transition-colors duration-300 placeholder:text-cream/25`;

  return (
    <section
      id="reservation"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary-light overflow-hidden"
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-5"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-primary-light/98" />
      </div>
      <div className="absolute inset-0 mandala-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-40 left-10 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-saffron/3 rounded-full blur-[130px]" />
      <div className="absolute bottom-40 right-10 w-32 h-32 sm:w-48 sm:h-48 lg:w-60 lg:h-60 bg-maroon/5 rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Book Your Experience
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            Make a <span className="text-gradient-gold italic">Reservation</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm sm:text-[15px]">
            Reserve your place at our table. For parties larger than 10, please
            contact us directly for a bespoke arrangement.
          </p>
        </div>

        <div
          className={`relative transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="absolute -inset-3 bg-gradient-to-br from-gold/5 via-saffron/3 to-transparent" />
          <div className="relative bg-primary/50 border border-gold/15 p-6 sm:p-10 lg:p-14 backdrop-blur-sm luxury-border">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 border-2 border-gold rounded-full flex items-center justify-center animate-gold-pulse">
                  <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-cream mb-4">
                  Dhanyavaad!
                </h3>
                <p className="text-cream/50 max-w-lg mx-auto mb-2 text-sm leading-relaxed">
                  Thank you, <span className="text-gold">{formData.name}</span>.
                  Your table for <span className="text-gold">{formData.guests}</span> has
                  been reserved for <span className="text-gold">{formData.date}</span> at{" "}
                  <span className="text-gold">{formData.time}</span>.
                </p>
                <p className="text-cream/40 text-xs mb-8">
                  A confirmation has been sent to {formData.email}
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", date: "", time: "", guests: "2 Guests", occasion: "None", message: "" });
                  }}
                  className="px-10 py-3.5 border border-gold/30 text-gold text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold/10 hover:border-gold"
                >
                  New Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Full Name *
                    </label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className={inputClasses("name")} placeholder="Your full name" />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Email Address *
                    </label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses("email")} placeholder="your@email.com" />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Phone Number *
                    </label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses("phone")} placeholder="+91 98765 43210" />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Party Size *
                    </label>
                    <select name="guests" value={formData.guests} onChange={handleChange} className={`${inputClasses("guests")} appearance-none cursor-pointer`}>
                      {partySizes.map((size) => (
                        <option key={size} value={size} className="bg-primary text-cream">{size}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Preferred Date *
                    </label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} min={getMinDate()} className={`${inputClasses("date")} cursor-pointer`} />
                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                      Preferred Time *
                    </label>
                    <select name="time" value={formData.time} onChange={handleChange} className={`${inputClasses("time")} appearance-none cursor-pointer`}>
                      <option value="" className="bg-primary text-cream">Select a time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot} className="bg-primary text-cream">{slot}</option>
                      ))}
                    </select>
                    {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                    Special Occasion
                  </label>
                  <select name="occasion" value={formData.occasion} onChange={handleChange} className={`${inputClasses("occasion")} appearance-none cursor-pointer`}>
                    {occasions.map((occ) => (
                      <option key={occ} value={occ} className="bg-primary text-cream">{occ}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">
                    Special Requests or Dietary Requirements
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className={`${inputClasses("message")} resize-none border border-gold/10 focus:border-gold px-4`}
                    placeholder="Any allergies, dietary restrictions, or special requests..."
                  />
                </div>

                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative px-14 py-4 bg-gold text-primary font-bold text-[11px] tracking-[0.25em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
                  >
                    <span className={`relative z-10 flex items-center gap-2 justify-center ${isSubmitting ? "opacity-0" : "opacity-100"}`}>
                      Confirm Reservation
                    </span>
                    {isSubmitting && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-5 h-5 text-primary animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </button>
                </div>

                <p className="text-center text-cream/25 text-xs tracking-wider">
                  For parties of 10+, please call{" "}
                  <a href="tel:+919876543210" className="text-gold/50 hover:text-gold transition-colors">
                    +91 98765 43210
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
