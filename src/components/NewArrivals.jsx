import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Heart, ShoppingBag, X, ChevronLeft, ChevronRight, Check } from "lucide-react";

export const initialProducts = [
  {
    id: 1,
    name: "L'Éclipse Peaked Blazer",
    category: "Women",
    price: 1250,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop",
    details: "Sartorial precision tailored in heavy Italian wool with sleek satin peaked lapels.",
    sizes: ["XS", "S", "M", "L"],
    tag: "Signature",
  },
  {
    id: 2,
    name: "Liquid Silk Runway Gown",
    category: "Women",
    price: 1890,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    details: "Liquid mulberry silk gown featuring an elegant cowl neckline and structural open back detail.",
    sizes: ["S", "M", "L"],
    tag: "Limited",
  },
  {
    id: 3,
    name: "Monolith Buckle Boot",
    category: "Luxury",
    price: 950,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    details: "Structural premium calfskin leather boots with thick rubber platform soles and custom gold buckle details.",
    sizes: ["38", "39", "40", "41", "42"],
    tag: "Essential",
  },
  {
    id: 4,
    name: "Kanak Zari Heritage Saree",
    category: "Wedding",
    price: 2400,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    details: "Pure handloom Banarasi silk hand-woven over 3 months, showcasing heavy gold and silver zari borders.",
    sizes: ["Free Size"],
    tag: "Heritage",
  },
  {
    id: 5,
    name: "Obsidian Gabardine Trench",
    category: "Men",
    price: 1650,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop",
    details: "Water-resistant premium gabardine trench featuring an oversized storm flap and weighted gold-buckled sash.",
    sizes: ["M", "L", "XL", "XXL"],
    tag: "Runway",
  },
];

export default function NewArrivals({ onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [sizeSelected, setSizeSelected] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);
  const carouselRef = useRef(null);

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((wId) => wId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const handleScroll = (direction) => {
    const { current } = carouselRef;
    if (current) {
      const scrollAmount = current.offsetWidth * 0.8;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const openQuickView = (product, e) => {
    e.stopPropagation();
    setSelectedProduct(product);
    setSizeSelected(product.sizes[0]);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
    setAddedMessage(false);
  };

  const handleAddProduct = () => {
    if (!selectedProduct) return;
    onAddToCart({
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      selectedSize: sizeSelected,
    });
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 2000);
  };

  return (
    <section id="new-arrivals" className="py-24 bg-noir border-b border-gold/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
              The Latest
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide mt-2">
              New Arrivals
            </h2>
          </div>
          {/* Controls */}
          <div className="flex space-x-4">
            <button
              onClick={() => handleScroll("left")}
              className="w-10 h-10 border border-gold/20 flex items-center justify-center text-ivory hover:text-gold hover:border-gold transition-all duration-300 rounded-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="w-10 h-10 border border-gold/20 flex items-center justify-center text-ivory hover:text-gold hover:border-gold transition-all duration-300 rounded-sm"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="flex space-x-8 overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 drag-carousel cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {initialProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <motion.div
                key={product.id}
                className="w-72 sm:w-80 flex-shrink-0 snap-start bg-noir border border-gold/10 group rounded-sm p-4 relative flex flex-col justify-between"
              >
                {/* Wishlist Button */}
                <button
                  onClick={(e) => toggleWishlist(product.id, e)}
                  className="absolute top-6 right-6 z-20 text-ivory/65 hover:text-gold transition-colors duration-300"
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    size={18}
                    className={isWishlisted ? "fill-gold stroke-gold" : "stroke-current"}
                  />
                </button>

                {/* Badge Tag */}
                <span className="absolute top-6 left-6 z-20 text-[8px] tracking-[0.2em] font-sans uppercase font-bold text-noir bg-gold px-2.5 py-1">
                  {product.tag}
                </span>

                {/* Image Wrap */}
                <div className="relative aspect-[3/4] overflow-hidden border border-gold/5 mb-6 zoom-view">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Quick View Hover State */}
                  <div className="absolute inset-0 bg-noir/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <button
                      onClick={(e) => openQuickView(product, e)}
                      className="quick-view-btn px-6 py-2.5 bg-ivory text-noir font-sans text-xs uppercase tracking-widest font-semibold flex items-center space-x-2 shadow-lg hover:bg-gold hover:text-noir transition-colors duration-300"
                    >
                      <Eye size={14} />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Price and Details */}
                <div className="space-y-2 text-left">
                  <span className="text-[9px] uppercase tracking-widest text-gold font-sans font-medium">
                    {product.category}
                  </span>
                  <h3 className="font-serif text-base text-ivory tracking-wide group-hover:text-gold transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-sm font-sans font-semibold text-ivory/80">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={closeQuickView}
              className="fixed inset-0 bg-black z-100"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl max-h-[90vh] bg-noir border border-gold/20 z-101 flex flex-col md:flex-row overflow-hidden shadow-2xl rounded-sm"
            >
              {/* Close Button */}
              <button
                onClick={closeQuickView}
                className="absolute top-6 right-6 z-25 text-ivory/80 hover:text-gold transition-colors duration-300"
              >
                <X size={20} />
              </button>

              {/* Left Column: Image */}
              <div className="w-full md:w-1/2 h-72 md:h-auto overflow-hidden relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover filter brightness-[0.85]"
                />
              </div>

              {/* Right Column: Copy Details */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium">
                      {selectedProduct.category}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-ivory tracking-wide uppercase mt-1">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-xl font-sans font-bold text-gold mt-2">
                      ${selectedProduct.price.toLocaleString()}
                    </p>
                  </div>

                  <p className="text-sm font-sans text-ivory/70 leading-relaxed">
                    {selectedProduct.details}
                  </p>

                  {/* Size Selector */}
                  <div>
                    <span className="text-xs uppercase tracking-wider text-ivory/50 font-sans font-semibold">
                      Select Size
                    </span>
                    <div className="flex space-x-3 mt-3">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSizeSelected(size)}
                          className={`w-12 h-10 border text-xs font-sans uppercase font-medium flex items-center justify-center transition-all duration-300 ${
                            sizeSelected === size
                              ? "bg-gold border-gold text-noir"
                              : "border-gold/20 text-ivory hover:border-gold hover:text-gold"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call To Action */}
                <div className="mt-8 space-y-4">
                  <button
                    onClick={handleAddProduct}
                    className="w-full py-4 bg-gold text-noir text-xs uppercase tracking-widest hover:bg-gold-light transition-all duration-300 font-sans font-semibold flex items-center justify-center space-x-2 shine-sweep"
                  >
                    {addedMessage ? (
                      <>
                        <Check size={16} />
                        <span>Added to Wardrobe</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={16} />
                        <span>Add To Wardrobe</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-ivory/40 font-sans uppercase tracking-wider">
                    Complimentary White Glove Delivery & Returns Included
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
