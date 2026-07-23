"use client";

const hours = [
  { day: "Monday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Tuesday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Wednesday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:00 PM" },
  { day: "Thursday", time: "12:00 PM – 3:00 PM, 6:00 PM – 11:30 PM" },
  { day: "Friday", time: "12:00 PM – 3:30 PM, 6:00 PM – 12:00 AM" },
  { day: "Saturday", time: "12:00 PM – 3:30 PM, 6:00 PM – 12:00 AM" },
  { day: "Sunday", time: "11:00 AM – 4:00 PM (Brunch), 6:00 PM – 11:00 PM" },
];

const faqs = [
  { q: "Do you accept walk-ins?", a: "We highly recommend reservations, especially for dinner service. Walk-ins are accommodated based on availability." },
  { q: "Is there a dress code?", a: "Smart casual to formal attire. We kindly request no sportswear, flip-flops, or casual beachwear." },
  { q: "Do you cater to dietary restrictions?", a: "Absolutely. Our kitchen is equipped to handle vegetarian, vegan, gluten-free, and most allergen-specific requirements. Please inform us when booking." },
  { q: "Can I bring my own wine?", a: "Yes, we offer corkage at ₹1,500 per bottle for wines not on our list. Our sommelier is happy to suggest pairings." },
  { q: "Do you offer private dining?", a: "Yes, we have three private dining rooms accommodating 8-40 guests. Please contact us for details." },
];

export default function ContactPage() {
  const todayIndex = (() => { const d = new Date().getDay(); return d === 0 ? 6 : d - 1; })();

  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Reach Out</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            <span className="text-gradient-gold italic">Contact</span> Us
          </h1>
          <div className="gold-divider mx-auto mt-6" />
        </div>
      </div>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            <div className="relative h-[400px] sm:h-[500px] overflow-hidden border border-gold/15">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.2617606498!2d72.825833!3d19.017656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d9c0b0b0b0b0%3A0xb0b0b0b0b0b0b0b0!2sBreach+Candy%2C+Cumballa+Hill%2C+Mumbai%2C+Maharashtra+400026!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0, filter: "grayscale(70%) sepia(25%) hue-rotate(340deg) brightness(0.75)" }} allowFullScreen loading="lazy" title="Zaika Restaurant location in Breach Candy, Mumbai" />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="font-cormorant text-3xl font-bold text-cream mb-6">Get in Touch</h2>
                <div className="space-y-5">
                  {[
                    { icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>, label: "42, Breach Candy Road, Cumballa Hill, Mumbai 400026" },
                    { icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>, label: "+91 98765 43210 · +91 22 2345 6789" },
                    { icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>, label: "reservations@zaikatheroyalkitchen.com" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-9 h-9 border border-gold/20 flex items-center justify-center flex-shrink-0 text-gold/50">{item.icon}</div>
                      <p className="text-cream/60 text-sm mt-1.5">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gold/10 pt-6">
                <h3 className="font-cormorant text-2xl font-bold text-cream mb-4">Opening Hours</h3>
                <div className="space-y-1">
                  {hours.map((item, i) => (
                    <div key={item.day} className={`flex justify-between items-center py-2 text-sm ${i === todayIndex ? "text-gold bg-gold/5 px-3 -mx-3" : "text-cream/50"}`}>
                      <span className="font-medium">{item.day}{i === todayIndex && <span className="ml-2 text-[9px] tracking-[0.2em] uppercase bg-gold/10 px-2 py-0.5">Today</span>}</span>
                      <span className="text-xs sm:text-sm font-light text-right">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-primary-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-cormorant text-3xl sm:text-4xl font-bold text-cream text-center mb-10">
            Frequently Asked <span className="text-gradient-gold italic">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-gold/10 bg-primary/50 [&[open]]:border-gold/30 transition-colors">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-cormorant text-lg font-bold text-cream hover:text-gold transition-colors">
                  {faq.q}
                  <svg className="w-5 h-5 text-gold/50 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-5 text-cream/50 text-sm leading-relaxed font-light border-t border-gold/10 pt-4">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
