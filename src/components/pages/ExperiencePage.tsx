"use client";

const experiences = [
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85", title: "Private Dining", titleHindi: "निजी भोज", desc: "Intimate private rooms for 8-40 guests, adorned with Mughal-inspired decor, dedicated butler service, and customised menus for celebrations, weddings, and corporate events.", features: ["Dedicated Butler", "Custom Menu", "AV Equipment", "Floral Decor"] },
  { image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=85", title: "Tandoor Theatre", titleHindi: "तंदूर थिएटर", desc: "A front-row seat to the ancient art of clay oven cooking. Watch our master tandoor chef craft breads and meats over live flames right at your table.", features: ["Live Cooking", "Chef Interaction", "Front Row Seats", "Signature Menu"] },
  { image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=85", title: "Royal Thali Experience", titleHindi: "रॉयल थाली", desc: "A grand 24-course thali served on pure silver platters, featuring regional treasures from across India — from Kashmir to Kerala.", features: ["Silver Platter", "24 Courses", "Regional Cuisines", "Royal Service"] },
  { image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=85", title: "Chai Lounge", titleHindi: "चाय लाउंज", desc: "Pre or post-dinner artisan chai from our collection of 40+ rare Indian tea blends, paired with delicate mithai (sweets).", features: ["40+ Tea Blends", "Mithai Pairing", "Relaxed Setting", "Live Music"] },
  { image: "https://images.unsplash.com/photo-1528712306091-ed0763094c98?w=800&q=85", title: "Masala Room", titleHindi: "मसाला कक्ष", desc: "An open spice room where our chefs grind fresh masalas daily. A sensory journey through the aromatic heart of Indian cuisine.", features: ["Fresh Grinding", "Spice Shopping", "Chef-Led Tours", "Take Home Kits"] },
  { image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=85", title: "Wine & Spirits Bar", titleHindi: "वाइन बार", desc: "Our curated collection of 300+ Indian wines, craft spirits, and signature cocktails that complement the bold flavours of our cuisine.", features: ["300+ Labels", "Sommelier Service", "Cocktail Pairings", "Tasting Flights"] },
];

const events = [
  { image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=85", title: "Weddings & Engagements", desc: "Bespoke wedding menus, elaborate decor, and seamless coordination for your special day." },
  { image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=85", title: "Corporate Events", desc: "Impress clients and colleagues with private dining, team celebrations, and product launches." },
  { image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=85", title: "Festival Celebrations", desc: "Celebrate Diwali, Eid, Holi, and other festivals with special themed menus and events." },
  { image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=85", title: "Chef's Table", desc: "An exclusive 8-seat experience with Chef Vikram, featuring a 12-course tasting menu." },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Beyond Dining</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            The <span className="text-gradient-gold italic">Experience</span>
          </h1>
          <p className="font-hindi text-gold/30 text-xl mt-2">अनुभव</p>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm">Every detail at Zaika has been thoughtfully designed to transport you to the grand courts of Indian royalty.</p>
        </div>
      </div>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {experiences.map((exp, i) => (
            <div key={exp.title} className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
              <div className={`relative overflow-hidden ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <div className="absolute -inset-2 bg-gradient-to-br from-gold/8 to-transparent" />
                <div className="relative luxury-border overflow-hidden">
                  <img src={exp.image} alt={exp.title} className="w-full h-[350px] sm:h-[420px] object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                </div>
              </div>
              <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                <p className="font-hindi text-gold/40 text-sm mb-1">{exp.titleHindi}</p>
                <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-5">{exp.title}</h2>
                <p className="text-cream/50 text-sm sm:text-[15px] leading-relaxed font-light mb-6">{exp.desc}</p>
                <div className="grid grid-cols-2 gap-3">
                  {exp.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-cream/40 text-sm">
                      <span className="w-1.5 h-1.5 bg-gold/60 rounded-full flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
              Private <span className="text-gradient-gold italic">Events</span>
            </h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {events.map((evt) => (
              <div key={evt.title} className="group border border-gold/10 overflow-hidden bg-primary/50 hover:border-gold/30 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <img src={evt.image} alt={evt.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-cormorant text-xl font-bold text-cream group-hover:text-gold transition-colors">{evt.title}</h3>
                  <p className="text-cream/40 text-sm mt-2 font-light leading-relaxed">{evt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
