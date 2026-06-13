import { motion } from "framer-motion";

const galleryItems = [
  {
    id: 1,
    title: "Atelier Backstage",
    category: "Process",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/4]",
  },
  {
    id: 2,
    title: "The Sculpted Heel",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-square",
  },
  {
    id: 3,
    title: "24k Zari Embroidery",
    category: "Detail",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/5]",
  },
  {
    id: 4,
    title: "Liquid Silk Close-up",
    category: "Fabric",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[4/3]",
  },
  {
    id: 5,
    title: "Runway Step",
    category: "Runway",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[2/3]",
  },
  {
    id: 6,
    title: "Archival Sketches",
    category: "Design",
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-square",
  },
];

export default function FashionGallery() {
  return (
    <section className="py-24 bg-noir px-6 md:px-12 border-t border-gold/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
            The Vignettes
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide">
            Atelier Moodboard
          </h2>
          <p className="text-ivory/60 text-xs font-sans uppercase tracking-widest max-w-md mt-2">
            A visual collage of textures, craftsmanship, and raw creativity.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-8 space-y-8">
          {galleryItems.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
                className="break-inside-avoid relative overflow-hidden group border border-gold/10 bg-[#0c0c0c] rounded-sm cursor-pointer shine-sweep"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full ${item.aspect} object-cover filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700`}
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-6 flex flex-col justify-end text-left z-20">
                  <span className="text-gold text-[8px] uppercase tracking-widest font-sans font-medium mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base text-ivory tracking-wide uppercase">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
