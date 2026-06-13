import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X, ArrowRight, Trash2 } from "lucide-react";

export default function Navbar({ cart, onRemoveFromCart, onClearCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const navLinks = [
    { name: "Collections", href: "#collections" },
    { name: "Lookbook", href: "#lookbook" },
    { name: "New Arrivals", href: "#new-arrivals" },
    { name: "Shop", href: "#shop" },
    { name: "Brand Story", href: "#story" },
    { name: "AI Try-On", href: "#try-on" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark py-4 border-b border-gold/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Menu Icon (Mobile) / Left Spacer */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-ivory hover:text-gold transition-colors duration-300"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Nav Links (Desktop Left/Center-Left) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group text-xs uppercase tracking-widest text-ivory/80 hover:text-gold font-sans font-medium transition-colors duration-300"
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Logo (Centered) */}
          <a
            href="#"
            className="flex flex-col items-center justify-center text-center select-none"
          >
            <h1 className="text-xl md:text-2xl font-serif tracking-[0.25em] text-ivory font-bold uppercase transition-all duration-300 hover:text-gold">
              NOIR ÉTOILE
            </h1>
            <span className="text-[7px] md:text-[8px] uppercase tracking-[0.6em] text-gold font-sans font-light mt-1">
              Haute Couture
            </span>
          </a>

          {/* Nav Links (Desktop Center-Right) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.slice(3).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group text-xs uppercase tracking-widest text-ivory/80 hover:text-gold font-sans font-medium transition-colors duration-300"
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Actions (Right) */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <button
              className="text-ivory/90 hover:text-gold transition-colors duration-300 hidden sm:block"
              aria-label="Search items"
            >
              <Search size={18} />
            </button>

            {/* Shopping Bag with indicator */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-ivory/90 hover:text-gold transition-colors duration-300 flex items-center"
              aria-label="Open cart"
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-gold text-noir text-[9px] font-sans font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-noir"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-100"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-noir border-l border-gold/10 z-101 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-gold/10 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <h3 className="font-serif text-lg text-ivory tracking-wider uppercase font-semibold">
                    Your Wardrobe
                  </h3>
                  <span className="text-xs font-sans text-gold">({totalItems})</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-ivory/75 hover:text-gold transition-colors duration-300"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingBag size={48} className="text-ivory/20 stroke-[1]" />
                    <p className="text-sm font-sans text-ivory/60 tracking-wider">
                      Your bag is empty.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2 border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-noir transition-all duration-300 font-sans"
                    >
                      Explore Collections
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize}`}
                      className="flex space-x-4 pb-6 border-b border-gold/5 items-center justify-between"
                    >
                      <div className="flex space-x-4 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 object-cover border border-gold/10"
                        />
                        <div>
                          <h4 className="font-serif text-sm text-ivory tracking-wide">
                            {item.name}
                          </h4>
                          <p className="text-[11px] font-sans text-gold mt-0.5">
                            Size: {item.selectedSize} | Qty: {item.quantity}
                          </p>
                          <p className="text-xs font-sans text-ivory/80 mt-1">
                            ${(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.id, item.selectedSize)}
                        className="text-ivory/40 hover:text-red-500 transition-colors duration-300"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout Summary */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-gold/10 bg-black/40 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-sans text-ivory/60 uppercase tracking-widest">
                      <span>Subtotal</span>
                      <span>${totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans text-ivory/60 uppercase tracking-widest">
                      <span>Shipping</span>
                      <span className="text-gold">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-sm font-sans text-ivory font-semibold uppercase tracking-widest pt-2 border-t border-gold/5">
                      <span>Estimated Total</span>
                      <span className="text-gold">${totalPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={onClearCart}
                      className="py-3 border border-gold/20 text-ivory/70 text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-all duration-300 font-sans"
                    >
                      Clear Bag
                    </button>
                    <button
                      onClick={() => alert("Proceeding to secure checkout on NOIR ÉTOILE server...")}
                      className="py-3 bg-gold text-noir text-xs uppercase tracking-widest hover:bg-gold-light transition-all duration-300 font-sans font-semibold flex items-center justify-center space-x-2 shine-sweep"
                    >
                      <span>Checkout</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-100"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.4 }}
              className="fixed left-0 top-0 bottom-0 w-full max-w-xs bg-noir border-r border-gold/10 z-101 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-12">
                  <span className="font-serif text-sm tracking-[0.2em] text-gold uppercase">
                    Noir Étoile
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-ivory/75 hover:text-gold transition-colors duration-300"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex flex-col space-y-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm uppercase tracking-widest text-ivory/90 hover:text-gold font-sans font-medium transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-gold/10 pt-6 space-y-4">
                <p className="text-[10px] uppercase tracking-wider text-ivory/40 font-sans">
                  Assistance Hours: 24/7 Concierge
                </p>
                <div className="flex space-x-4 text-xs font-sans text-gold">
                  <a href="#" className="hover:underline">Boutiques</a>
                  <a href="#" className="hover:underline">Contact</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
