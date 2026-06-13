import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Heart, ShoppingBag, X, Check } from "lucide-react";

const gridProducts = [
  {
    id: 1,
    name: "L'Éclipse Peaked Blazer",
    category: "Women",
    price: 1250,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop",
    details: "Sartorial precision tailored in heavy Italian wool with sleek satin peaked lapels.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 2,
    name: "Liquid Silk Runway Gown",
    category: "Women",
    price: 1890,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    details: "Liquid mulberry silk gown featuring an elegant cowl neckline and structural open back detail.",
    sizes: ["S", "M", "L"],
  },
  {
    id: 3,
    name: "Monolith Buckle Boot",
    category: "Luxury",
    price: 950,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    details: "Structural premium calfskin leather boots with thick rubber platform soles and custom gold buckle details.",
    sizes: ["38", "39", "40", "41", "42"],
  },
  {
    id: 4,
    name: "Kanak Zari Heritage Saree",
    category: "Wedding",
    price: 2400,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
    details: "Pure handloom Banarasi silk hand-woven over 3 months, showcasing heavy gold and silver zari borders.",
    sizes: ["Free Size"],
  },
  {
    id: 5,
    name: "Obsidian Gabardine Trench",
    category: "Men",
    price: 1650,
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop",
    details: "Water-resistant premium gabardine trench featuring an oversized storm flap and weighted gold-buckled sash.",
    sizes: ["M", "L", "XL", "XXL"],
  },
  {
    id: 6,
    name: "Structured Wool Overcoat",
    category: "Men",
    price: 1950,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
    details: "Heavyweight virgin wool overcoat with unstructured drop shoulders and custom gold lining.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 7,
    name: "Tailored Tuxedo Jacket",
    category: "Men",
    price: 1400,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop",
    details: "Slim-fit peak lapel tuxedo jacket made from ultra-fine Merino wool with grossgrain trims.",
    sizes: ["48", "50", "52", "54"],
  },
  {
    id: 8,
    name: "Monochromatic Drape Skirt",
    category: "Women",
    price: 890,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=600&auto=format&fit=crop",
    details: "Asymmetric pleated skirt in matte crepe with an industrial gold-tone pin closure.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 9,
    name: "Gold Embossed Leather Bag",
    category: "Luxury",
    price: 1750,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
    details: "Structured bag crafted in box-calf leather with heat-stamped gold monogramming and sliding chain strap.",
    sizes: ["One Size"],
  },
  {
    id: 10,
    name: "Ivory Silk Sherwani",
    category: "Wedding",
    price: 2900,
    image: "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=600&auto=format&fit=crop",
    details: "Premium raw silk sherwani intricately hand-embroidered with micro-pearls and antique gold threads.",
    sizes: ["M", "L", "XL"],
  },
  {
    id: 11,
    name: "Oversized Cashmere Knit",
    category: "Casual",
    price: 780,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop",
    details: "Ultra-soft premium Mongolian cashmere sweater in a relaxed, slouchy shape with ribbed cuffs.",
    sizes: ["XS/S", "M/L"],
  },
  {
    id: 12,
    name: "Street Luxury Utility Pant",
    category: "Casual",
    price: 650,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop",
    details: "Relaxed cargo pants in technical cotton-twill featuring polished gold hardware and modular straps.",
    sizes: ["28", "30", "32", "34"],
  },
];

const categories = ["All", "Women", "Men", "Luxury", "Wedding", "Casual"];

export default function ProductGrid({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [sizeSelected, setSizeSelected] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);

  const toggleWishlist = (id, e) => {
    e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((wId) => wId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const filteredProducts = activeTab === "All"
    ? gridProducts
    : gridProducts.filter((product) => product.category === activeTab);

  const openQuickView = (product) => {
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
    <section id="shop" className="py-24 bg-noir px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 space-y-4">
        <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
          The Atelier Catalogue
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-ivory tracking-wide">
          Shop The Runway
        </h2>
        <div className="w-12 h-[1px] bg-gold" />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-5 py-2 text-xs uppercase tracking-widest font-sans transition-all duration-300 rounded-sm border ${
              activeTab === category
                ? "bg-gold border-gold text-noir font-semibold"
                : "border-gold/10 text-ivory/60 hover:border-gold/30 hover:text-gold"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid of items */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={product.id}
                className="group border border-gold/5 bg-[#0e0e0e] p-4 flex flex-col justify-between cursor-pointer rounded-sm hover:border-gold/25 transition-all duration-300"
                onClick={() => openQuickView(product)}
              >
                <div>
                  {/* Photo Frame */}
                  <div className="relative aspect-[3/4] overflow-hidden border border-gold/5 mb-6">
                    {/* Wishlist */}
                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className="absolute top-4 right-4 z-20 text-ivory/60 hover:text-gold transition-colors duration-300"
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        size={16}
                        className={isWishlisted ? "fill-gold stroke-gold" : "stroke-current"}
                      />
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-noir/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <span className="px-5 py-2.5 bg-ivory text-noir font-sans text-[10px] uppercase tracking-widest font-semibold flex items-center space-x-1.5 shadow-lg">
                        <Eye size={12} />
                        <span>View Piece</span>
                      </span>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="text-left space-y-1.5">
                    <span className="text-[8px] uppercase tracking-widest text-gold font-sans">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-sm text-ivory tracking-wide group-hover:text-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                  </div>
                </div>

                <div className="text-left mt-4 pt-3 border-t border-gold/5 flex justify-between items-center">
                  <span className="text-xs font-sans font-semibold text-ivory/80">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-gold font-sans font-medium flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Quick Buy</span>
                    <ShoppingBag size={10} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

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
