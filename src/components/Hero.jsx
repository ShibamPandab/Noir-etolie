import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax translation effects
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-noir"
    >
      {/* Background Image with Slow Zoom & Parallax */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 w-full h-[120%]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-noir/50 via-noir/30 to-noir z-10" />
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 6, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1920&auto=format&fit=crop"
          alt="NOIR ÉTOILE Runway Campaign"
          className="w-full h-full object-cover filter brightness-[0.75]"
        />
      </motion.div>

      {/* Editorial Content */}
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center select-none"
      >
        {/* Subtle Season Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-gold text-[10px] md:text-xs tracking-[0.4em] uppercase font-sans font-semibold mb-6"
        >
          Winter/Autumn Campaign 2026
        </motion.p>

        {/* Big Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold tracking-tight text-ivory max-w-5xl leading-none"
        >
          WE DON'T FOLLOW <br />
          <span className="text-stroke-gold text-gold font-light italic">TRENDS.</span> <br className="hidden sm:block" />
          WE CREATE THEM.
        </motion.h2>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12"
        >
          <motion.a
            href="#collections"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border border-gold overflow-hidden"
          >
            {/* Slide background on hover */}
            <span className="absolute inset-0 bg-gold transition-transform duration-500 origin-bottom transform translate-y-full group-hover:translate-y-0" />
            
            <span className="relative z-10 text-xs font-sans text-gold uppercase tracking-[0.25em] font-semibold group-hover:text-noir transition-colors duration-300">
              Discover The Runway
            </span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="text-[8px] uppercase tracking-[0.3em] text-ivory/50 font-sans mb-3">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-gold"
        >
          <ArrowDown size={14} className="stroke-[1.5]" />
        </motion.div>
      </div>
    </section>
  );
}
