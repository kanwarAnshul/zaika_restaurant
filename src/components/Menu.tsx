"use client";

import { useEffect, useRef, useState } from "react";

const menuCategories = [
  {
    id: "starters",
    name: "Shuruaat",
    nameHindi: "शुरुआत",
    subtitle: "Starters",
    items: [
      {
        name: "Galouti Kebab",
        description: "Melt-in-your-mouth minced lamb, royal Awadhi spices, served on roomali roti",
        price: "₹850",
        badge: "Signature",
        dietary: [],
      },
      {
        name: "Tandoori Jhinga",
        description: "Tiger prawns marinated in saffron yogurt, chargrilled in the clay oven",
        price: "₹1,200",
        badge: "Chef's Pick",
        dietary: ["gf"],
      },
      {
        name: "Dahi Puri Chaat",
        description: "Crispy puris, spiced yogurt, tamarind chutney, pomegranate pearls",
        price: "₹450",
        dietary: ["v"],
      },
      {
        name: "Seekh Kebab",
        description: "Hand-minced lamb, fresh herbs, char-grilled over charcoal",
        price: "₹750",
        dietary: ["gf"],
      },
    ],
  },
  {
    id: "mains",
    name: "Mukhya Bhojan",
    nameHindi: "मुख्य भोजन",
    subtitle: "Main Courses",
    items: [
      {
        name: "Raan-e-Zaika",
        description: "Whole leg of lamb, 48-hour marination, slow-roasted with Lucknowi spices",
        price: "₹2,800",
        badge: "Signature",
        dietary: ["gf"],
      },
      {
        name: "Murgh Makhani",
        description: "Tandoori chicken simmered in butter-tomato gravy, cream, fenugreek",
        price: "₹950",
        badge: "Iconic",
        dietary: ["gf"],
      },
      {
        name: "Biryani-e-Khaas",
        description: "Dum-cooked basmati, saffron, rose water, slow-cooked with tender meat",
        price: "₹1,400",
        badge: "Must Try",
        dietary: ["gf"],
      },
      {
        name: "Paneer Lababdar",
        description: "Cottage cheese in rich tomato-cashew gravy, butter, cream, cardamom",
        price: "₹650",
        dietary: ["v", "gf"],
      },
    ],
  },
  {
    id: "bread",
    name: "Roti aur Naan",
    nameHindi: "रोटी और नान",
    subtitle: "Breads & Rice",
    items: [
      {
        name: "Garlic Naan",
        description: "Tandoor-baked flatbread with roasted garlic and butter",
        price: "₹180",
        dietary: ["v"],
      },
      {
        name: "Truffle Roomali Roti",
        description: "Paper-thin hand-stretched bread, truffle oil, sea salt",
        price: "₹320",
        badge: "Premium",
        dietary: ["v"],
      },
      {
        name: "Saffron Pulao",
        description: "Aged basmati, saffron threads, caramelised onions, whole spices",
        price: "₹350",
        dietary: ["v", "gf"],
      },
      {
        name: "Bread Basket",
        description: "Selection of naan, roti, paratha, and puri",
        price: "₹450",
        dietary: ["v"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Meetha",
    nameHindi: "मीठा",
    subtitle: "Desserts",
    items: [
      {
        name: "Rasmalai Tres Leches",
        description: "Indian-inspired tres leches, cardamom sponge, saffron cream, pistachio dust",
        price: "₹550",
        badge: "Fusion",
        dietary: ["v"],
      },
      {
        name: "Kulfi Falooda",
        description: "House-made saffron kulfi, rose vermicelli, basil seeds, rabri",
        price: "₹420",
        dietary: ["v", "gf"],
      },
      {
        name: "Gulab Jamun Brulee",
        description: "Caramelised gulab jamun, vanilla bean custard, rose syrup, gold leaf",
        price: "₹480",
        badge: "Must Try",
        dietary: ["v"],
      },
      {
        name: "Chocolate Samosa",
        description: "Dark chocolate, cardamom, pistachio, served with vanilla ice cream",
        price: "₹380",
        dietary: ["v"],
      },
    ],
  },
  {
    id: "drinks",
    name: "Peey",
    nameHindi: "पीय",
    subtitle: "Drinks",
    items: [
      {
        name: "Royal Thandai",
        description: "Chilled spiced milk, saffron, almonds, fennel, rose petals",
        price: "₹350",
        badge: "Classic",
        dietary: ["v", "gf"],
      },
      {
        name: "Mango Lassi Royale",
        description: "Alphonso mango, saffron yogurt, cardamom, edible gold",
        price: "₹320",
        dietary: ["v", "gf"],
      },
      {
        name: "Masala Chai Old Fashioned",
        description: "Bourbon infused with chai spices, jaggery, aromatic bitters",
        price: "₹650",
        badge: "Cocktail",
        dietary: ["gf"],
      },
    ],
  },
];

const dietaryIcons: Record<string, { label: string; color: string }> = {
  v: { label: "Veg", color: "text-green-400" },
  vg: { label: "Vegan", color: "text-green-500" },
  gf: { label: "GF", color: "text-amber-400" },
  df: { label: "DF", color: "text-blue-400" },
};

export default function Menu() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("starters");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary-light overflow-hidden"
    >
      <div className="absolute inset-0 mandala-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="absolute top-40 left-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px] bg-maroon/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-40 right-0 w-40 h-40 sm:w-56 sm:h-56 lg:w-[300px] lg:h-[300px] bg-saffron/3 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Culinary Artistry
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            Our <span className="text-gradient-gold italic">Pantry</span>
          </h2>
          <p className="font-hindi text-gold/30 text-lg mt-2">हमारा मेनू</p>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm sm:text-[15px]">
            Each dish is a journey through the royal kitchens of India — slow-cooked
            with patience, seasoned with tradition, and served with pride.
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 sm:px-7 py-2.5 sm:py-3 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-400 ${
                activeCategory === cat.id
                  ? "bg-gold text-primary shadow-lg shadow-gold/20"
                  : "border border-gold/20 text-cream/50 hover:border-gold/50 hover:text-gold"
              }`}
            >
              <span className="font-cormorant text-sm sm:text-base font-bold normal-case tracking-wide">{cat.nameHindi}</span>
              <span className="hidden sm:inline text-[9px] ml-2 opacity-60">{cat.subtitle}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {menuCategories
            .find((cat) => cat.id === activeCategory)
            ?.items.map((item, index) => (
              <div
                key={item.name}
                className={`group relative bg-primary/60 border border-gold/8 p-6 sm:p-8 transition-all duration-600 hover:border-gold/25 hover:bg-primary/80 hover:shadow-xl hover:shadow-gold/5 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {item.badge && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-gold/10 text-gold text-[9px] tracking-[0.2em] uppercase border border-gold/20">
                    {item.badge}
                  </span>
                )}

                <div className="flex items-start justify-between gap-4 pr-16 sm:pr-0">
                  <div>
                    <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-cream group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-cream/40 text-sm leading-relaxed font-light max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-cormorant text-2xl font-bold text-gold">
                    {item.price}
                  </span>
                  {item.dietary.length > 0 && (
                    <div className="flex gap-2">
                      {item.dietary.map((d) => (
                        <span
                          key={d}
                          className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 border ${
                            d === "v"
                              ? "text-green-400 border-green-400/30 bg-green-400/5"
                              : "text-amber-400 border-amber-400/30 bg-amber-400/5"
                          }`}
                          title={dietaryIcons[d]?.label}
                        >
                          {dietaryIcons[d]?.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold/60 to-transparent group-hover:w-full transition-all duration-700" />
              </div>
            ))}
        </div>

        <div
          className={`mt-12 sm:mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <p className="text-cream/30 text-xs mb-6 tracking-wider italic">
            * Seasonal availability · All prices inclusive of taxes · Veg ▲ Non-Veg ●
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-3.5 border border-gold/30 text-gold text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-400 hover:bg-gold/10 hover:border-gold group"
          >
            <span>View Complete Menu</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
