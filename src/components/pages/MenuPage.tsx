"use client";

import { useState } from "react";

const categories = [
  {
    id: "snacks",
    name: "Snacks & Chaat",
    nameHindi: "स्नैक्स और चाट",
    description: "Street food elevated to an art form — crispy, tangy, and bursting with flavour.",
    heroImage: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&q=85",
    items: [
      { name: "Dahi Puri Chaat", description: "Crispy puris filled with spiced yogurt, tamarind chutney, mint, pomegranate pearls, and sev", price: "₹450", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", badge: "Bestseller", veg: true },
      { name: "Samosa Platter", description: "Mini lamb and potato samosas, trio of chutneys — tamarind, mint, and green chili", price: "₹380", image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&q=80", veg: false },
      { name: "Papdi Chaat", description: "Crispy wafers, boiled potatoes, chickpeas, sweet yogurt, tangy chutneys", price: "₹350", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", veg: true },
      { name: "Bhel Puri Royale", description: "Puffed rice, sev, onions, tomatoes, tamarind — served in a copper bowl", price: "₹320", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80", badge: "Royal Twist", veg: true },
      { name: "Paneer Tikka bites", description: "Chargrilled cottage cheese cubes, bell peppers, onions, mint chutney", price: "₹420", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", veg: true },
      { name: "Chicken Seekh Rolls", description: "Hand-minced chicken seekh, roomali roti, pickled onions, green chutney", price: "₹480", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80", veg: false },
    ],
  },
  {
    id: "breakfast",
    name: "Breakfast & Brunch",
    nameHindi: "नाश्ता",
    description: "A royal start to your morning — traditional flavours with a contemporary twist.",
    heroImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=85",
    items: [
      { name: "Mughlai Paratha", description: "Flaky layered paratha stuffed with spiced minced meat, served with curry and raita", price: "₹350", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", veg: false },
      { name: "Masala Dosa Royale", description: "Crispy rice crepe, spiced potato filling, sambar, coconut chutney, filtered coffee", price: "₹280", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&q=80", badge: "South Indian", veg: true },
      { name: "Egg Bhurji Toast", description: "Spiced scrambled eggs, butter-toasted sourdough, pickled onions, fresh herbs", price: "₹260", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80", veg: false },
      { name: "Aloo Puri", description: "Fluffy deep-fried bread, spiced potato curry, pickle, and fresh coriander", price: "₹240", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80", veg: true },
      { name: "Idli Sambhar Bowl", description: "Steamed rice cakes, drumstick sambar, coconut chutney, gunpowder", price: "₹220", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&q=80", veg: true },
      { name: "Chole Bhature", description: "Fluffy fried bread, rich chickpea curry, onions, lemon, green chili", price: "₹280", image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=400&q=80", badge: "Classic", veg: true },
    ],
  },
  {
    id: "lunch",
    name: "Lunch Thalis",
    nameHindi: "दोपहर का भोजन",
    description: "Grand platters that celebrate the diversity of Indian regional cuisines.",
    heroImage: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1200&q=85",
    items: [
      { name: "Royal Rajasthani Thali", description: "Dal Bati Churma, Ker Sangri, Gatte ki Sabzi, Papad, Churma, Rabri — 14 items", price: "₹1,200", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80", badge: "Grand", veg: true },
      { name: "Awadhi Lucknowi Thali", description: "Biryani, Korma, Seekh Kebab, Naan, Raita, Sheermal, Phirni — 12 items", price: "₹1,400", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", badge: "Signature", veg: false },
      { name: "Kerala Sadya Thali", description: "Avial, Sambar, Rasam, Pachadi, Payasam, Banana Chips, Rice — 16 items", price: "₹950", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80", veg: true },
      { name: "Punjabi Dhaba Thali", description: "Makki di Roti, Sarson ka Saag, Dal Makhani, Butter Chicken, Lassi — 10 items", price: "₹850", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", veg: false },
      { name: "Gujarati Kathiyawadi Thali", description: "Undhiyu, Dhokla, Thepla, Kadhi, Shrikhand, Fafda, Jalebi — 18 items", price: "₹750", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", veg: true },
      { name: "Bengali Thali", description: "Shorshe Ilish, Cholar Dal, Begun Bhaja, Luchi, Mishti Doi — 11 items", price: "₹1,100", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80", veg: false },
    ],
  },
  {
    id: "dinner",
    name: "Dinner Mains",
    nameHindi: "रात का खाना",
    description: "The grand finale of your day — masterful dishes from our tandoor and kitchen.",
    heroImage: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&q=85",
    items: [
      { name: "Raan-e-Zaika", description: "Whole leg of lamb, 48-hour marination, slow-roasted with Lucknowi spices, saffron jus", price: "₹2,800", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", badge: "Signature", veg: false },
      { name: "Murgh Makhani", description: "Tandoori chicken simmered in butter-tomato gravy, cream, fenugreek leaves", price: "₹950", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80", badge: "Iconic", veg: false },
      { name: "Biryani-e-Khaas", description: "Dum-cooked basmati, saffron, rose water, caramelised onions, slow-cooked meat", price: "₹1,400", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", badge: "Must Try", veg: false },
      { name: "Paneer Lababdar", description: "Cottage cheese in rich tomato-cashew gravy, butter, cream, cardamom", price: "₹650", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", veg: true },
      { name: "Dal Makhani Royale", description: "Black lentils slow-cooked for 48 hours, butter, cream, kasuri methi", price: "₹550", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80", badge: "Slow-cooked", veg: true },
      { name: "Tandoori Jhinga", description: "Tiger prawns marinated in saffron yogurt, chargrilled in the clay oven", price: "₹1,200", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", badge: "Seafood", veg: false },
      { name: "Butter Chicken", description: "Tandoori chicken pieces in velvety tomato-cream sauce, butter, fenugreek", price: "₹850", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", veg: false },
      { name: "Palak Paneer", description: "Fresh cottage cheese in silky spinach purée, garlic, cumin, cream", price: "₹550", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80", veg: true },
    ],
  },
  {
    id: "breads",
    name: "Breads & Rice",
    nameHindi: "रोटी और चावल",
    description: "Fresh from the tandoor and hand — the perfect accompaniment to every meal.",
    heroImage: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=85",
    items: [
      { name: "Garlic Naan", description: "Tandoor-baked flatbread with roasted garlic and butter", price: "₹180", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", veg: true },
      { name: "Truffle Roomali Roti", description: "Paper-thin hand-stretched bread, truffle oil, sea salt flakes", price: "₹320", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", badge: "Premium", veg: true },
      { name: "Saffron Pulao", description: "Aged basmati, saffron threads, caramelised onions, whole spices", price: "₹350", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", veg: true },
      { name: "Butter Roti", description: "Whole wheat tandoor bread, brushed with white butter", price: "₹120", image: "https://images.unsplash.com/photo-1586444248879-bc604cbd555a?w=400&q=80", veg: true },
      { name: "Cheese Naan", description: "Tandoor bread stuffed with melted cheese and coriander", price: "₹220", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80", veg: true },
      { name: "Bread Basket", description: "Selection of naan, roti, paratha, and kulcha", price: "₹450", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80", veg: true },
    ],
  },
  {
    id: "desserts",
    name: "Meetha (Desserts)",
    nameHindi: "मीठा",
    description: "Sweet finales that celebrate the rich dessert heritage of India.",
    heroImage: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=1200&q=85",
    items: [
      { name: "Rasmalai Tres Leches", description: "Indian-inspired tres leches, cardamom sponge, saffron cream, pistachio dust", price: "₹550", image: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=400&q=80", badge: "Fusion Star", veg: true },
      { name: "Kulfi Falooda", description: "House-made saffron kulfi, rose vermicelli, basil seeds, rabri", price: "₹420", image: "https://images.unsplash.com/photo-1571006046853-61c6a3e45e8c?w=400&q=80", badge: "Classic", veg: true },
      { name: "Gulab Jamun Brulee", description: "Caramelised gulab jamun, vanilla bean custard, rose syrup, gold leaf", price: "₹480", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80", badge: "Must Try", veg: true },
      { name: "Chocolate Samosa", description: "Dark chocolate, cardamom, pistachio filling, served with vanilla ice cream", price: "₹380", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", veg: true },
      { name: "Rasgulla Shots", description: "Bengali cheese dumplings in saffron syrup, served chilled in shot glasses", price: "₹350", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", veg: true },
      { name: "Phirni Cup", description: "Creamy rice pudding, cardamom, saffron, pistachios, rose petals", price: "₹280", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80", veg: true },
    ],
  },
  {
    id: "drinks",
    name: "Peey (Drinks)",
    nameHindi: "पीय",
    description: "Handcrafted beverages — from royal thandais to modern Indian cocktails.",
    heroImage: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&q=85",
    items: [
      { name: "Royal Thandai", description: "Chilled spiced milk, saffron, almonds, fennel, rose petals, cardamom", price: "₹350", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80", badge: "Classic", veg: true },
      { name: "Mango Lassi Royale", description: "Alphonso mango, saffron yogurt, cardamom, edible gold leaf", price: "₹320", image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80", veg: true },
      { name: "Masala Chai Old Fashioned", description: "Bourbon infused with chai spices, jaggery, aromatic bitters, cinnamon", price: "₹650", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80", badge: "Cocktail", veg: true },
      { name: "Nimbu Pani Sparkling", description: "Fresh lime, cumin, black salt, sparkling water, mint", price: "₹220", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80", veg: true },
      { name: "Kesar Lassi", description: "Thick yogurt, saffron, cardamom, pistachios, rose water", price: "₹280", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80", veg: true },
      { name: "Tamarind Cooler", description: "Tamarind, jaggery, cumin, black salt, ginger, served chilled", price: "₹240", image: "https://images.unsplash.com/photo-1560508179-b2c9d3716e22?w=400&q=80", veg: true },
    ],
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("snacks");
  const active = categories.find((c) => c.id === activeCategory) ?? categories[0];

  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Our Culinary Art</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            The <span className="text-gradient-gold italic">Menu</span>
          </h1>
          <p className="font-hindi text-gold/30 text-xl mt-2">हमारा मेनू</p>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm">
            A journey through the royal kitchens of India — each dish slow-cooked
            with patience, seasoned with tradition, and served with pride.
          </p>
        </div>
      </div>

      <div className="sticky top-[60px] z-30 bg-primary/95 backdrop-blur-xl border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-5 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-gold text-primary"
                    : "border border-gold/15 text-cream/40 hover:border-gold/40 hover:text-gold"
                }`}
              >
                <span className="font-cormorant text-sm normal-case tracking-wide">{cat.nameHindi}</span>
                <span className="hidden sm:inline text-[9px] ml-2 opacity-60">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="relative py-16 sm:py-20">
        <div className="absolute inset-0 mandala-pattern opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="relative rounded-none overflow-hidden mb-12 h-[300px] sm:h-[400px]">
            <img src={active.heroImage} alt={active.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <p className="font-hindi text-gold/50 text-lg">{active.nameHindi}</p>
              <h2 className="font-cormorant text-3xl sm:text-4xl md:text-5xl font-bold text-cream mt-1">{active.name}</h2>
              <p className="text-cream/50 text-sm mt-2 max-w-xl font-light">{active.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {active.items.map((item, index) => (
              <div
                key={item.name}
                className="group flex gap-4 sm:gap-5 bg-primary/60 border border-gold/8 p-4 sm:p-5 transition-all duration-500 hover:border-gold/25 hover:bg-primary/80 hover:shadow-lg hover:shadow-gold/5 animate-fade-in-up"
                style={{ animationDelay: `${index * 80}ms`, animationFillMode: "backwards" }}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden border border-gold/10">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-cormorant text-lg sm:text-xl font-bold text-cream group-hover:text-gold transition-colors">{item.name}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        {item.badge && <span className="text-[9px] tracking-[0.15em] uppercase text-gold bg-gold/10 px-2 py-0.5 border border-gold/20">{item.badge}</span>}
                        <span className={`text-[9px] tracking-wider uppercase px-1.5 py-0.5 border ${item.veg ? "text-green-400 border-green-400/30" : "text-red-400 border-red-400/30"}`}>
                          {item.veg ? "VEG" : "NON-VEG"}
                        </span>
                      </div>
                    </div>
                    <span className="font-cormorant text-xl sm:text-2xl font-bold text-gold flex-shrink-0">{item.price}</span>
                  </div>
                  <p className="mt-2 text-cream/40 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
