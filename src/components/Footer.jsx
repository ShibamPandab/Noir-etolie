import { ArrowUp, Globe, CreditCard } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-noir text-ivory/60 font-sans text-xs py-20 px-6 md:px-12 border-t border-gold/10 relative overflow-hidden">
      
      {/* Decorative Brand Text Backdrop */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.015] w-full text-center">
        <span className="font-serif text-[12vw] tracking-[0.2em] text-ivory font-bold uppercase leading-none">
          ÉTOILE
        </span>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative z-10">
        
        {/* Brand Summary */}
        <div className="space-y-6 lg:col-span-2 text-left">
          <div className="flex flex-col">
            <h4 className="font-serif text-lg text-ivory tracking-[0.2em] uppercase font-bold">
              NOIR ÉTOILE
            </h4>
            <span className="text-[7px] uppercase tracking-[0.6em] text-gold mt-1 font-sans">
              Haute Couture
            </span>
          </div>
          <p className="text-ivory/50 text-[11px] leading-relaxed max-w-sm tracking-wide">
            An independent luxury fashion house bridging sharp Parisian geometries with heritage handloom weaving. We do not follow trends, we build generational legends.
          </p>
          <div className="space-y-2 pt-2">
            <p className="text-[10px] text-gold uppercase tracking-widest font-semibold">
              Concierge Desk:
            </p>
            <p className="text-ivory/70 text-xs">concierge@noiretoile.com</p>
            <p className="text-ivory/70 text-xs">+33 1 42 68 53 00 (Paris HQ)</p>
          </div>
        </div>

        {/* Directory Column 1 */}
        <div className="space-y-4 text-left">
          <h5 className="text-gold text-[10px] uppercase tracking-[0.25em] font-semibold">
            Collections
          </h5>
          <ul className="space-y-2.5 text-ivory/70">
            <li><a href="#collections" className="hover:text-gold transition-colors duration-300">L'été Doré (Summer)</a></li>
            <li><a href="#collections" className="hover:text-gold transition-colors duration-300">Nuit Noire (Evening)</a></li>
            <li><a href="#collections" className="hover:text-gold transition-colors duration-300">Kanak Heritage (Sarees)</a></li>
            <li><a href="#collections" className="hover:text-gold transition-colors duration-300">Bridal Couture</a></li>
            <li><a href="#collections" className="hover:text-gold transition-colors duration-300">Street Luxury</a></li>
          </ul>
        </div>

        {/* Directory Column 2 */}
        <div className="space-y-4 text-left">
          <h5 className="text-gold text-[10px] uppercase tracking-[0.25em] font-semibold">
            Concierge Services
          </h5>
          <ul className="space-y-2.5 text-ivory/70">
            <li><a href="#" className="hover:text-gold transition-colors duration-300">White Glove Delivery</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Atelier Alterations</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Private Viewing Rooms</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Garment Care Guide</a></li>
          </ul>
        </div>

        {/* Directory Column 3 */}
        <div className="space-y-4 text-left">
          <h5 className="text-gold text-[10px] uppercase tracking-[0.25em] font-semibold">
            House of Étoile
          </h5>
          <ul className="space-y-2.5 text-ivory/70">
            <li><a href="#story" className="hover:text-gold transition-colors duration-300">Our Legacy Story</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Craftsmanship Workshops</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Press & Editorial</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Sustainability Pledge</a></li>
            <li><a href="#" className="hover:text-gold transition-colors duration-300">Atelier Careers</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        {/* Localization controls */}
        <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-wider text-ivory/50">
          
          <div className="flex items-center space-x-1.5 hover:text-gold cursor-pointer transition-colors duration-300">
            <Globe size={11} />
            <span>Region: International (EN)</span>
          </div>

          <div className="flex items-center space-x-1.5 hover:text-gold cursor-pointer transition-colors duration-300">
            <CreditCard size={11} />
            <span>Currency: USD ($)</span>
          </div>

          <div>
            <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-gold transition-colors duration-300">Terms of Sale</a>
          </div>

        </div>

        {/* Scroll To Top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-2 border border-gold/20 text-gold hover:border-gold hover:bg-gold/5 transition-all duration-300 px-4 py-2.5 rounded-sm uppercase text-[9px] tracking-widest font-semibold"
        >
          <span>Back To Top</span>
          <ArrowUp size={11} />
        </button>

      </div>

      <div className="max-w-7xl mx-auto mt-6 text-center md:text-left text-[9px] uppercase tracking-widest text-ivory/30">
        © {new Date().getFullYear()} NOIR ÉTOILE Luxury Fashion House. All Rights Reserved. Designed by Antigravity.
      </div>
    </footer>
  );
}
