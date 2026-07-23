"use client";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Our Heritage</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            Our <span className="text-gradient-gold italic">Story</span>
          </h1>
          <p className="font-hindi text-gold/30 text-xl mt-2">हमारी कहानी</p>
          <div className="gold-divider mx-auto mt-6" />
        </div>
      </div>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/10 to-transparent opacity-60" />
              <div className="relative overflow-hidden luxury-border">
                <img src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=85" alt="Royal Indian thali" className="w-full h-[400px] sm:h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary/90 border border-gold/30 px-5 py-4 backdrop-blur-sm">
                <p className="font-cormorant text-4xl font-bold text-gold">1987</p>
                <p className="text-cream/50 text-[10px] tracking-[0.2em] uppercase">Founded</p>
              </div>
            </div>
            <div>
              <h2 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-6 leading-tight">
                Born from the <span className="text-gradient-gold italic">Ancient Kitchens</span> of the Mughals
              </h2>
              <div className="space-y-5 text-cream/60 font-light leading-relaxed text-sm sm:text-[15px]">
                <p>Zaika carries forward a culinary tradition that has delighted royalty for centuries. Our journey began in 1987 when Chef Vikram Rathore inherited secret recipes passed down through seven generations of royal cooks from the courts of Lucknow.</p>
                <p>Every dish is a masterpiece — slow-cooked in hand-beaten copper vessels called degs, seasoned with freshly ground spices from our masala room, and finished with saffron threads sourced directly from the valleys of Kashmir.</p>
                <p>What started as a 12-seat restaurant in a charming Breach Candy townhouse has grown into one of India's most celebrated fine dining destinations, while never losing sight of the warmth and generosity that defines Indian hospitality.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {[
              { image: "https://images.unsplash.com/photo-1577219491135-ce3961c8e5c8?w=600&q=85", title: "Chef Vikram Rathore", role: "Executive Chef & Founder", desc: "7th generation royal cook, trained at Le Cordon Bleu, returned to preserve India's culinary heritage." },
              { image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&q=85", title: "Chef Priya Deshmukh", role: "Head Pastry Chef", desc: "Merging French pastry techniques with Indian flavours to create desserts that tell stories." },
              { image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=85", title: "Chef Arjun Nair", role: "Sous Chef", desc: "Master of the tandoor, bringing 20 years of expertise in live-fire cooking to every dish." },
            ].map((chef) => (
              <div key={chef.title} className="group text-center">
                <div className="relative overflow-hidden mb-6 mx-auto w-48 h-48 rounded-full border-2 border-gold/20">
                  <img src={chef.image} alt={chef.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="font-cormorant text-xl font-bold text-gold">{chef.title}</h3>
                <p className="text-cream/40 text-xs tracking-wider uppercase mt-1">{chef.role}</p>
                <p className="text-cream/50 text-sm mt-3 font-light leading-relaxed max-w-xs mx-auto">{chef.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-24">
            {[
              { number: "37+", label: "Years of Heritage" },
              { number: "300+", label: "Spice Recipes" },
              { number: "50K+", label: "Guests Annually" },
              { number: "7th", label: "Generation Chef" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-8 border border-gold/10 bg-primary/50 hover:border-gold/30 transition-colors">
                <p className="font-cormorant text-4xl font-bold text-gold">{stat.number}</p>
                <p className="text-cream/40 text-xs tracking-[0.15em] uppercase mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="relative p-8 sm:p-12 border border-gold/15 bg-primary-light/50 text-center">
            <div className="absolute inset-0 mandala-pattern opacity-10" />
            <div className="relative">
              <svg className="w-8 h-8 text-gold/30 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              <p className="font-cormorant text-2xl sm:text-3xl italic text-cream/70 leading-relaxed max-w-3xl mx-auto">&ldquo;In every grain of saffron, in every flame of the tandoor, lives the soul of a thousand years of culinary wisdom. We don&apos;t just cook food — we preserve a living heritage.&rdquo;</p>
              <div className="gold-divider-long mx-auto mt-6 mb-4" />
              <p className="text-gold/60 text-xs tracking-[0.2em] uppercase">— Chef Vikram Rathore, Founder</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
