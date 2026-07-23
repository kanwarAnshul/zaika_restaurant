"use client";

import { useState } from "react";

const galleries = [
  { id: "food", label: "Food", images: [
    { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=85", alt: "Butter Chicken" },
    { src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=85", alt: "Biryani" },
    { src: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=85", alt: "Tandoori Platter" },
    { src: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=85", alt: "Paneer Tikka" },
    { src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85", alt: "Naan Bread" },
    { src: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=600&q=85", alt: "Desserts" },
    { src: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=600&q=85", alt: "Spice Arrangement" },
    { src: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=85", alt: "Chicken Curry" },
  ]},
  { id: "ambiance", label: "Ambiance", images: [
    { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=85", alt: "Main Dining Hall" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=85", alt: "Table Setting" },
    { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85", alt: "Private Dining Room" },
    { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=85", alt: "Bar Area" },
    { src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=85", alt: "Outdoor Seating" },
    { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=85", alt: "Entrance" },
  ]},
  { id: "kitchen", label: "Kitchen", images: [
    { src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=85", alt: "Chef at Work" },
    { src: "https://images.unsplash.com/photo-1577219491135-ce3961c8e5c8?w=600&q=85", alt: "Plating" },
    { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85", alt: "Tandoor Oven" },
    { src: "https://images.unsplash.com/photo-1528712306091-ed0763094c98?w=600&q=85", alt: "Spice Grinding" },
    { src: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&q=85", alt: "Kitchen Action" },
    { src: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&q=85", alt: "Pastry Station" },
  ]},
  { id: "events", label: "Events", images: [
    { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=85", alt: "Wedding Reception" },
    { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=85", alt: "Corporate Event" },
    { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=85", alt: "Festival Celebration" },
    { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=85", alt: "Private Party" },
  ]},
];

export default function GalleryPage() {
  const [activeGallery, setActiveGallery] = useState("food");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const active = galleries.find((g) => g.id === activeGallery) ?? galleries[0];

  return (
    <div className="min-h-screen bg-primary">
      <div className="relative pt-28 sm:pt-32 pb-16 bg-primary-light overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">Visual Journey</span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream">
            The <span className="text-gradient-gold italic">Gallery</span>
          </h1>
          <div className="gold-divider mx-auto mt-6" />
        </div>
      </div>

      <div className="sticky top-[60px] z-30 bg-primary/95 backdrop-blur-xl border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 justify-center">
            {galleries.map((g) => (
              <button key={g.id} onClick={() => setActiveGallery(g.id)} className={`px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-300 ${activeGallery === g.id ? "bg-gold text-primary" : "border border-gold/15 text-cream/40 hover:text-gold hover:border-gold/40"}`}>
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {active.images.map((img, i) => (
              <div key={i} className="group cursor-pointer overflow-hidden border border-gold/8 animate-fade-in-up" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }} onClick={() => setSelectedImage(i)}>
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-gold text-xs tracking-wider">{img.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-2xl animate-fade-in" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-4 right-4 sm:top-8 sm:right-8 text-cream/50 hover:text-gold transition-colors z-10 p-2" onClick={() => setSelectedImage(null)} aria-label="Close">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <button className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-cream/50 hover:text-gold transition-colors z-10 p-2" onClick={(e) => { e.stopPropagation(); setSelectedImage((selectedImage - 1 + active.images.length) % active.images.length); }} aria-label="Previous">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-cream/50 hover:text-gold transition-colors z-10 p-2" onClick={(e) => { e.stopPropagation(); setSelectedImage((selectedImage + 1) % active.images.length); }} aria-label="Next">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="max-w-5xl max-h-[80vh] px-4" onClick={(e) => e.stopPropagation()}>
            <img src={active.images[selectedImage].src.replace("w=600", "w=1200")} alt={active.images[selectedImage].alt} className="max-w-full max-h-[70vh] object-contain mx-auto" />
            <p className="text-center text-gold text-xs tracking-[0.3em] uppercase mt-4">{active.images[selectedImage].alt}</p>
            <p className="text-center text-cream/30 text-xs mt-1">{selectedImage + 1} / {active.images.length}</p>
          </div>
        </div>
      )}
    </div>
  );
}
