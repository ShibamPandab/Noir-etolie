import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const pages = [
  {
    id: 1,
    title: "The Architecture of Style",
    description: "Meticulous geometry meets fluid drapery. Each seam is calculated, each fold deliberate, carving a silhouette that demands attention and commands authority.",
    quote: "“Simplicity is the keynote of all true elegance.”",
    author: "Coco Chanel",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop",
    offset: "0%",
  },
  {
    id: 2,
    title: "Monochromatic Poetry",
    description: "The ultimate expression of complexity within simplicity. By stripping away chromatic noise, we isolate form, shadow, and texture to evoke raw emotion.",
    quote: "“Black is modest and arrogant at the same time.”",
    author: "Yohji Yamamoto",
    image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=1000&auto=format&fit=crop",
    offset: "15%",
  },
  {
    id: 3,
    title: "The Gilded Age",
    description: "A modern renaissance celebrating metallic threads, handcrafted embroidery, and fine heavy velvet. It is fashion that feels like armor, and shines like a legacy.",
    quote: "“Gold represents the eternal glow of self-reinvention.”",
    author: "Noir Étoile Design Atelier",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop",
    offset: "30%",
  },
];

export default function Lookbook() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section 
      ref={containerRef} 
      id="lookbook" 
      className="relative bg-[#050505] py-24 border-t border-b border-gold/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
            The Lookbook
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide mt-2">
            Maison Narratives
          </h2>
        </div>

        {/* Desktop Sticky Scroll Magazine Layout */}
        <div className="relative space-y-32 md:space-y-48">
          {pages.map((page, index) => {
            return (
              <LookbookItem 
                key={page.id} 
                page={page} 
                index={index} 
                total={pages.length} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LookbookItem({ page, index, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Calculate parallax offsets for editorial overlay feel
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 min-h-[70vh] ${
        isEven ? "" : "md:flex-row-reverse"
      }`}
    >
      {/* Editorial Photo Frame */}
      <div className="w-full md:w-1/2 overflow-hidden border border-gold/10 relative group">
        <div className="absolute inset-0 bg-gold/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10" />
        <motion.div style={{ y: yImage }} className="h-[400px] md:h-[600px] w-full">
          <img
            src={page.image}
            alt={page.title}
            className="w-full h-full object-cover filter grayscale brightness-[0.8] contrast-[1.1] hover:grayscale-0 hover:brightness-[0.95] transition-all duration-1000"
          />
        </motion.div>
        <div className="absolute bottom-4 left-4 text-xs font-sans text-gold bg-noir/80 px-3 py-1 uppercase tracking-widest border border-gold/10">
          Chapter 0{page.id}
        </div>
      </div>

      {/* Copy Text Frame */}
      <motion.div 
        style={{ y: yText }} 
        className="w-full md:w-1/2 flex flex-col justify-center text-left"
      >
        <span className="text-[10px] font-sans tracking-[0.4em] text-gold uppercase mb-2">
          Volume II / Winter 26
        </span>
        <h3 className="font-serif text-2xl md:text-4xl text-ivory tracking-wide uppercase mb-6">
          {page.title}
        </h3>
        
        <p className="text-ivory/70 text-sm md:text-base font-sans tracking-wide leading-relaxed mb-8 max-w-lg">
          {page.description}
        </p>

        {/* Quote Block */}
        <div className="border-l-2 border-gold pl-6 py-2 max-w-md bg-gold/[0.02]">
          <p className="font-serif text-sm md:text-base italic text-gold tracking-wide">
            {page.quote}
          </p>
          <span className="block text-[10px] font-sans tracking-[0.2em] text-ivory/40 uppercase mt-2">
            — {page.author}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
