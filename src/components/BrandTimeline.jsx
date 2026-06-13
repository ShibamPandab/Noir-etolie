import { motion } from "framer-motion";

const milestones = [
  {
    year: "2020",
    title: "The Genesis",
    description: "NOIR ÉTOILE is founded by a coalition of design visionaries in Paris and master hand-weavers in India, bridging classical Western silhouettes with Eastern craft heritage.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop",
  },
  {
    year: "2022",
    title: "Milan Debut",
    description: "The Maison presents its first Spring/Summer collection at Milan Fashion Week, earning critical acclaim from Vogue and Harper's Bazaar for its revolutionary use of structured velvet and handloom silk.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop",
  },
  {
    year: "2024",
    title: "Red Carpet dressing",
    description: "Dressing leading global cinematic icons for the Met Gala and the Cannes Film Festival. The brand becomes synonymous with high-contrast luxury and timeless, bespoke tailoring.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop",
  },
  {
    year: "2026",
    title: "Global Flagships",
    description: "Opening premium, architectural boutique houses in Paris, Tokyo, London, and New York, bringing our bespoke wardrobe concierge services and digital try-on directly to the global elite.",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e12?q=80&w=600&auto=format&fit=crop",
  },
];

export default function BrandTimeline() {
  return (
    <section id="story" className="py-24 bg-noir px-6 md:px-12 border-t border-gold/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24 space-y-4">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
            Our History
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide">
            The Brand Journey
          </h2>
          <p className="text-ivory/60 text-xs font-sans uppercase tracking-widest max-w-md mt-2">
            A chronological legacy of boundary-breaking luxury design.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-12">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gold/20 transform -translate-x-1/2 z-0" />

          <div className="space-y-20 md:space-y-32">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={milestone.year}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Circle Indicator on the line */}
                  <div className="absolute left-4 md:left-1/2 top-4 w-4 h-4 bg-noir border-2 border-gold rounded-full transform -translate-x-1/2 z-10 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />

                  {/* Left Column (Content Side) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16 flex flex-col justify-center text-left"
                  >
                    <span className="text-4xl sm:text-5xl font-serif font-bold text-gold/30 tracking-tight mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-ivory tracking-wide uppercase mb-4">
                      {milestone.title}
                    </h3>
                    <p className="text-sm font-sans text-ivory/70 leading-relaxed max-w-md">
                      {milestone.description}
                    </p>
                  </motion.div>

                  {/* Right Column (Image Side) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16 mt-6 md:mt-0 flex items-center justify-center"
                  >
                    <div className="w-full max-w-md overflow-hidden border border-gold/10 relative group">
                      <div className="absolute inset-0 bg-gold/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full aspect-video md:aspect-[4/3] object-cover filter grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-[0.9] transition-all duration-700"
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
