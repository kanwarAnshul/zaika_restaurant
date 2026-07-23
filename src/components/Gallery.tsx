"use client";

import { useEffect, useRef, useState } from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=85",
    alt: "Butter Chicken — creamy tomato curry",
    category: "Signature",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&q=85",
    alt: "Tandoori platter with naan",
    category: "Tandoor",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=85",
    alt: "Royal Indian thali",
    category: "Thali",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=85",
    alt: "Saffron biryani",
    category: "Biryani",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=600&q=85",
    alt: "Restaurant interior with warm lighting",
    category: "Ambiance",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85",
    alt: "Tandoori prawns",
    category: "Seafood",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=85",
    alt: "Samosa with chutneys",
    category: "Starters",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=85",
    alt: "Live tandoor kitchen",
    category: "Kitchen",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1666190460412-e2dbf8de5d83?w=600&q=85",
    alt: "Indian spices arrangement",
    category: "Spices",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=85",
    alt: "Paneer tikka",
    category: "Vegetarian",
    span: "md:col-span-1",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight")
        setSelectedImage((prev) =>
          prev !== null ? (prev + 1) % galleryImages.length : null
        );
      if (e.key === "ArrowLeft")
        setSelectedImage((prev) =>
          prev !== null
            ? (prev - 1 + galleryImages.length) % galleryImages.length
            : null
        );
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-44 bg-primary overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold/40" />
            <span className="text-gold/60 text-[10px] tracking-[0.5em] uppercase font-montserrat">
              Visual Journey
            </span>
            <span className="w-8 h-[1px] bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream">
            A Feast for the <span className="text-gradient-gold italic">Eyes</span>
          </h2>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream/50 max-w-2xl mx-auto font-light tracking-wide text-sm sm:text-[15px]">
            A glimpse into the world of Zaika — where every plate is a canvas and
            every meal is a masterpiece.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer overflow-hidden ${
                image.span
              } transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative h-52 sm:h-60 md:h-full md:min-h-[220px] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-6 group-hover:translate-y-0">
                  <span className="text-gold text-[10px] tracking-[0.4em] uppercase mb-3 font-semibold">
                    {image.category}
                  </span>
                  <span className="w-10 h-[1px] bg-gold/50 mb-3" />
                  <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-primary/30 backdrop-blur-sm">
                    <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-gold/60 to-transparent group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-2xl animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-8 sm:right-8 text-cream/50 hover:text-gold transition-colors z-10 p-2"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-cream/50 hover:text-gold transition-colors z-10 p-2"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev !== null
                  ? (prev - 1 + galleryImages.length) % galleryImages.length
                  : null
              );
            }}
            aria-label="Previous image"
          >
            <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-cream/50 hover:text-gold transition-colors z-10 p-2"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) =>
                prev !== null
                  ? (prev + 1) % galleryImages.length
                  : null
              );
            }}
            aria-label="Next image"
          >
            <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="max-w-5xl max-h-[80vh] px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryImages[selectedImage].src.replace("w=600", "w=1200")}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-[70vh] object-contain mx-auto"
            />
            <div className="text-center mt-6">
              <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-semibold">
                {galleryImages[selectedImage].category}
              </p>
              <p className="text-cream/40 text-xs mt-2 tracking-wider">
                {selectedImage + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
