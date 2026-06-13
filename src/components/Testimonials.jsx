import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    quote: "The fabric drape is absolute perfection. NOIR ÉTOILE pieces feel like structural armor. They are not merely clothing; they are architectural works of art that command respect.",
    clientName: "Lady Vivienne Sterling",
    role: "British Fashion Council Editor",
    location: "London",
    rating: 5,
  },
  {
    id: 2,
    quote: "Their white-glove courier packaging and virtual try-on software set a new global gold standard. The dress fitted exactly as scanned, with absolutely zero alterations needed.",
    clientName: "Olivier Saint-Germain",
    role: "Art Collector & Curator",
    location: "Paris",
    rating: 5,
  },
  {
    id: 3,
    quote: "The fusion of handloom Banarasi silk zari with sharp, razor-cut Parisian lapels is sheer genius. It respects deep heritage while confidently launching it into the modern future.",
    clientName: "Aishwarya Rai-Kapoor",
    role: "Cultural Patron & Muse",
    location: "Mumbai",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const active = reviews[index];

  return (
    <section className="py-24 bg-[#050505] px-6 md:px-12 border-t border-b border-gold/5 relative overflow-hidden">
      {/* Background soft gold blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
        
        {/* Quote icon */}
        <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold rounded-full mb-8">
          <Quote size={20} className="stroke-[1.5]" />
        </div>

        {/* Carousel slide */}
        <div className="min-h-[220px] md:min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* Rating stars */}
              <div className="flex justify-center space-x-1">
                {[...Array(active.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold stroke-gold" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-serif text-lg md:text-2xl text-ivory tracking-wide leading-relaxed italic max-w-3xl">
                “{active.quote}”
              </p>

              {/* Client Name */}
              <div className="space-y-1">
                <h4 className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-gold">
                  {active.clientName}
                </h4>
                <p className="text-[10px] uppercase tracking-wider text-ivory/50 font-sans">
                  {active.role} — {active.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-8 mt-12">
          <button
            onClick={handlePrev}
            className="w-10 h-10 border border-gold/15 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-all duration-300 rounded-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex space-x-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-350 ${
                  index === i ? "bg-gold w-4" : "bg-gold/30"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 border border-gold/15 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-all duration-300 rounded-sm"
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
