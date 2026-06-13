import { motion } from "framer-motion";

const collections = [
  {
    id: "summer",
    title: "Summer Collection",
    subtitle: "L'été Doré",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    gridClass: "md:col-span-2 md:row-span-1 h-[450px]",
  },
  {
    id: "evening",
    title: "Evening Wear",
    subtitle: "Nuit Noire",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-1 h-[450px]",
  },
  {
    id: "sarees",
    title: "Luxury Sarees",
    subtitle: "Kanak Heritage",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-2 h-[600px] md:h-full",
  },
  {
    id: "bridal",
    title: "Bridal Couture",
    subtitle: "L'Amour Éternel",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-1 h-[400px]",
  },
  {
    id: "street",
    title: "Street Luxury",
    subtitle: "Étoile Urbaine",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-1 h-[400px]",
  },
];

export default function CollectionShowcase() {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = (yc - y) / 15; 
    const rotateY = (x - xc) / 15; 
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <section id="collections" className="py-24 bg-noir px-6 md:px-12 max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
        <div>
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
            The Portfolios
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide mt-2">
            Curated Collections
          </h2>
        </div>
        <p className="text-ivory/60 text-xs font-sans tracking-widest max-w-sm uppercase leading-relaxed">
          Each line represents an epoch of meticulous craftsmanship, designed to sculpt modern identity and define luxury.
        </p>
      </div>

      {/* Grid Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {collections.map((col, index) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className={`relative group overflow-hidden border border-gold/10 transition-transform duration-300 ease-out cursor-pointer rounded-sm shine-sweep ${col.gridClass}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.7] group-hover:brightness-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/30 to-transparent z-10" />
            </div>

            {/* Content overlay */}
            <div 
              style={{ transform: "translateZ(30px)" }}
              className="absolute inset-0 z-20 p-8 flex flex-col justify-end pointer-events-none"
            >
              <span className="text-gold text-[9px] uppercase tracking-[0.4em] font-sans font-medium mb-1">
                {col.subtitle}
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-ivory tracking-wide uppercase">
                {col.title}
              </h3>
              
              {/* Subtle line sweep trigger */}
              <div className="w-8 h-[1px] bg-gold mt-4 transition-all duration-500 group-hover:w-full" />
              
              <span className="text-[9px] font-sans tracking-[0.2em] text-ivory/40 uppercase mt-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                Explore Lookbook
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
