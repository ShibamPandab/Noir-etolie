import { motion } from "framer-motion";

const celebLooks = [
  {
    id: 1,
    name: "Zendaya",
    event: "Met Gala 2025",
    outfit: "Bespoke Sculpted Gilded Armor Gown",
    details: "Hand-molded 24k gold leaf corset paired with structural raw silk draping, crafted over 450 hours at our Paris atelier.",
    image: "https://images.unsplash.com/photo-1589083133356-aa13ceaef7fd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Timothée Chalamet",
    event: "Venice Film Festival",
    outfit: "Structured Open-Back Satin Tuxedo",
    details: "A crimson-lined backless double-breasted tuxedo jacket matched with tailored wool trousers and gold buckle accessories.",
    image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Deepika Padukone",
    event: "Cannes Film Festival",
    outfit: "Hand-woven Zari Heritage Saree",
    details: "Pure Banarasi georgette featuring gold wire threadwork, styled with a structured high-collar metallic cape.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function CelebrityCollection() {
  return (
    <section className="py-24 bg-[#050505] px-6 md:px-12 border-t border-gold/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
              The Red Carpet
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide mt-2">
              Celebrity Icons
            </h2>
          </div>
          <p className="text-ivory/60 text-xs font-sans tracking-widest max-w-sm uppercase leading-relaxed text-left">
            Crafting architectural statements for the world's most compelling cultural pioneers.
          </p>
        </div>

        {/* Massive Horizontal Cards Stack */}
        <div className="space-y-12">
          {celebLooks.map((look, index) => {
            return (
              <motion.div
                key={look.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 border border-gold/10 bg-noir rounded-sm overflow-hidden group hover:border-gold/30 transition-colors duration-500"
              >
                {/* Large Image - Left/Right (dynamic layout) */}
                <div className={`col-span-1 lg:col-span-7 h-72 sm:h-96 lg:h-[450px] overflow-hidden relative ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}>
                  <div className="absolute inset-0 bg-noir/20 group-hover:bg-noir/0 transition-colors duration-500 z-10" />
                  <img
                    src={look.image}
                    alt={look.name}
                    className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 z-20 bg-noir/85 border border-gold/25 px-4 py-2 text-left">
                    <span className="text-gold text-[10px] font-sans tracking-widest uppercase font-semibold">
                      {look.event}
                    </span>
                  </div>
                </div>

                {/* Content Details - Left/Right */}
                <div className={`col-span-1 lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between text-left ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}>
                  <div className="space-y-6">
                    <div>
                      <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-sans font-semibold">
                        Maison Muse
                      </span>
                      <h3 className="font-serif text-3xl text-ivory tracking-wide uppercase mt-1">
                        {look.name}
                      </h3>
                      <div className="w-12 h-[1px] bg-gold mt-4" />
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider text-gold font-sans font-bold">
                        {look.outfit}
                      </h4>
                      <p className="text-sm text-ivory/70 leading-relaxed font-sans">
                        {look.details}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gold/5 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-ivory/40 font-sans">
                      Atelier Archival Code: #{1000 + look.id}
                    </span>
                    <button className="text-xs uppercase tracking-[0.2em] font-sans text-gold hover:text-gold-light hover:underline transition-colors duration-300">
                      View Atelier Notes
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
