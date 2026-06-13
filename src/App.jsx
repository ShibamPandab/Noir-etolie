import { useState } from "react";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CollectionShowcase from "./components/CollectionShowcase";
import Lookbook from "./components/Lookbook";
import NewArrivals from "./components/NewArrivals";
import ProductGrid from "./components/ProductGrid";
import BrandTimeline from "./components/BrandTimeline";
import VirtualTryOn from "./components/VirtualTryOn";
import CelebrityCollection from "./components/CelebrityCollection";
import FashionGallery from "./components/FashionGallery";
import Testimonials from "./components/Testimonials";
import InstagramFeed from "./components/InstagramFeed";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  const [cart, setCart] = useState([]);

  // Fully functional shopping cart integration
  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (i) => i.id === item.id && i.selectedSize === item.selectedSize
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === id && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="relative min-h-screen bg-noir text-ivory selection:bg-gold selection:text-noir overflow-hidden">
      {/* Premium custom mouse interaction */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Main Page Layout */}
      <main>
        {/* Fullscreen Campaign Hero */}
        <Hero />

        {/* Portfolios / Grid collections */}
        <CollectionShowcase />

        {/* Magazine Lookbook stories */}
        <Lookbook />

        {/* Horizontal Carousel Arrivals */}
        <NewArrivals onAddToCart={handleAddToCart} />

        {/* Complete E-commerce Grid Catalogue */}
        <ProductGrid onAddToCart={handleAddToCart} />

        {/* Experimental Neural Fitting Try-On */}
        <VirtualTryOn />

        {/* Parallax Muse Gallery */}
        <CelebrityCollection />

        {/* Masonry Detail Moodboard */}
        <FashionGallery />

        {/* Client reviews slider */}
        <Testimonials />

        {/* Instagram Social Feed */}
        <InstagramFeed />

        {/* Immersive subscription form */}
        <Newsletter />
      </main>

      {/* Directory Footer */}
      <Footer />
    </div>
  );
}
