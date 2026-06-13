import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const Instagram = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500&auto=format&fit=crop",
    likes: "4.8k",
    comments: "142",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=500&auto=format&fit=crop",
    likes: "6.2k",
    comments: "289",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=500&auto=format&fit=crop",
    likes: "3.9k",
    comments: "95",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=500&auto=format&fit=crop",
    likes: "12.4k",
    comments: "492",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=500&auto=format&fit=crop",
    likes: "7.1k",
    comments: "185",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=500&auto=format&fit=crop",
    likes: "9.3k",
    comments: "302",
  },
];

export default function InstagramFeed() {
  return (
    <section className="py-24 bg-noir px-6 md:px-12 border-t border-gold/5 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 space-y-4">
        <Instagram size={24} className="text-gold" />
        <span className="text-gold text-xs uppercase tracking-[0.3em] font-sans font-semibold">
          Digital Atelier
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-ivory tracking-wide">
          #NoirEtoileAtelier
        </h2>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-sans text-ivory/60 hover:text-gold uppercase tracking-widest border-b border-gold/20 pb-0.5 transition-colors duration-300"
        >
          Follow Our Journey
        </a>
      </div>

      {/* Grid of posts */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {posts.map((post, index) => {
          return (
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative aspect-square overflow-hidden group border border-gold/5 bg-[#0c0c0c] rounded-sm"
            >
              <img
                src={post.image}
                alt={`Instagram Post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 z-10 pointer-events-none">
                <div className="flex items-center space-x-1.5 text-gold text-xs font-sans font-semibold">
                  <Heart size={14} className="fill-gold" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-gold text-xs font-sans font-semibold">
                  <MessageCircle size={14} className="fill-gold" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

    </section>
  );
}
