"use client";

import { useState, FormEvent } from "react";

const timeSlots = ["12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM"];
const partySizes = ["1 Guest","2 Guests","3 Guests","4 Guests","5 Guests","6 Guests","7 Guests","8 Guests","10+ Guests"];
const occasions = ["None","Birthday Celebration","Anniversary","Business Dinner","Date Night","Engagement Party","Family Gathering","Festival Celebration","Special Request"];

interface FormData { name: string; email: string; phone: string; date: string; time: string; guests: string; occasion: string; message: string; }

export default function ReservationsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", phone: "", date: "", time: "", guests: "2 Guests", occasion: "None", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const getMinDate = () => { const t = new Date(); t.setDate(t.getDate() + 1); return t.toISOString().split("T")[0]; };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Required";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Valid email required";
    if (!formData.phone.trim() || !/^[\d\s\-+()]{10,}$/.test(formData.phone)) e.phone = "Valid phone required";
    if (!formData.date) e.date = "Required";
    if (!formData.time) e.time = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const inputCls = (f: string) => `w-full bg-transparent border-b ${errors[f] ? "border-red-500" : "border-gold/15 focus:border-gold"} text-cream py-3 px-1 text-sm tracking-wide outline-none transition-colors duration-300 placeholder:text-cream/25`;

  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Book Now</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            Make a <span className="text-gradient-gold italic">Reservation</span>
          </h1>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light text-sm">Reserve your place at our table. For parties larger than 10, please contact us directly.</p>
        </div>
      </div>

      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 border border-gold/10 bg-primary/50">
                <h3 className="font-cormorant text-xl font-bold text-cream mb-4">Restaurant Info</h3>
                <div className="space-y-3 text-sm text-cream/50">
                  <p><span className="text-cream/70 font-medium">Address:</span><br />42, Breach Candy Road, Mumbai 400026</p>
                  <p><span className="text-cream/70 font-medium">Phone:</span><br />+91 98765 43210</p>
                  <p><span className="text-cream/70 font-medium">Email:</span><br />reservations@zaikatheroyalkitchen.com</p>
                </div>
              </div>
              <div className="p-6 border border-gold/10 bg-primary/50">
                <h3 className="font-cormorant text-xl font-bold text-cream mb-4">Dining Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-cream/50"><span>Lunch</span><span>12:00 PM - 3:00 PM</span></div>
                  <div className="flex justify-between text-cream/50"><span>Dinner</span><span>6:00 PM - 11:00 PM</span></div>
                  <div className="flex justify-between text-cream/50"><span>Sunday Brunch</span><span>11:00 AM - 4:00 PM</span></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              {isSubmitted ? (
                <div className="text-center py-16 border border-gold/15 bg-primary/50">
                  <div className="w-20 h-20 mx-auto mb-6 border-2 border-gold rounded-full flex items-center justify-center animate-gold-pulse">
                    <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="font-cormorant text-3xl font-bold text-cream mb-3">Dhanyavaad!</h3>
                  <p className="text-cream/50 text-sm max-w-md mx-auto mb-2">Thank you, <span className="text-gold">{formData.name}</span>. Your table for <span className="text-gold">{formData.guests}</span> is reserved for <span className="text-gold">{formData.date}</span> at <span className="text-gold">{formData.time}</span>.</p>
                  <p className="text-cream/30 text-xs mb-8">Confirmation sent to {formData.email}</p>
                  <button onClick={() => { setIsSubmitted(false); setFormData({ name: "", email: "", phone: "", date: "", time: "", guests: "2 Guests", occasion: "None", message: "" }); }} className="px-8 py-3 border border-gold/30 text-gold text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gold/10 transition-colors">New Reservation</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 border border-gold/15 bg-primary/50 p-6 sm:p-8 luxury-border">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Full Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} className={inputCls("name")} placeholder="Your full name" />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls("email")} placeholder="your@email.com" />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Phone *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputCls("phone")} placeholder="+91 98765 43210" />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Party Size *</label>
                      <select name="guests" value={formData.guests} onChange={handleChange} className={`${inputCls("guests")} appearance-none cursor-pointer`}>
                        {partySizes.map((s) => <option key={s} value={s} className="bg-primary text-cream">{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Date *</label>
                      <input type="date" name="date" value={formData.date} onChange={handleChange} min={getMinDate()} className={`${inputCls("date")} cursor-pointer`} />
                      {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Time *</label>
                      <select name="time" value={formData.time} onChange={handleChange} className={`${inputCls("time")} appearance-none cursor-pointer`}>
                        <option value="" className="bg-primary text-cream">Select time</option>
                        {timeSlots.map((s) => <option key={s} value={s} className="bg-primary text-cream">{s}</option>)}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Special Occasion</label>
                    <select name="occasion" value={formData.occasion} onChange={handleChange} className={`${inputCls("occasion")} appearance-none cursor-pointer`}>
                      {occasions.map((o) => <option key={o} value={o} className="bg-primary text-cream">{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-cream/40 text-[10px] tracking-[0.25em] uppercase mb-2 font-semibold">Special Requests</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows={3} className={`${inputCls("message")} resize-none border border-gold/10 focus:border-gold px-4`} placeholder="Dietary requirements, allergies, seating preferences..." />
                  </div>
                  <div className="text-center pt-2">
                    <button type="submit" disabled={isSubmitting} className="relative px-14 py-4 bg-gold text-primary font-bold text-[11px] tracking-[0.25em] uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/20 disabled:opacity-50 overflow-hidden group">
                      <span className={`relative z-10 ${isSubmitting ? "opacity-0" : "opacity-100"}`}>Confirm Reservation</span>
                      {isSubmitting && <span className="absolute inset-0 flex items-center justify-center"><svg className="w-5 h-5 text-primary animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg></span>}
                      <div className="absolute inset-0 bg-gradient-to-r from-gold-light via-gold to-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
