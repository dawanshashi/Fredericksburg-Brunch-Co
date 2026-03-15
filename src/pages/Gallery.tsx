import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

const categories = ["All", "Food", "Drinks", "Interior", "Favorites"];

const images = [
  { id: 1, category: "Food", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/BeignetsCafeDuMonde.jpg/1280px-BeignetsCafeDuMonde.jpg", alt: "Classic Beignets" },
  { id: 2, category: "Interior", src: "https://i.ibb.co/cK3dMPx1/471148712-122107199222674741-8102846258339964684-n.jpg", alt: "Cozy Interior" },
  { id: 3, category: "Drinks", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Latte_and_dark_coffee.jpg/1280px-Latte_and_dark_coffee.jpg", alt: "Locally Roasted Coffee" },
  { id: 4, category: "Food", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Traditional_Eggs_Benedict.jpg/1280px-Traditional_Eggs_Benedict.jpg", alt: "Eggs Benedict" },
  { id: 5, category: "Favorites", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg/960px-Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg", alt: "Buttermilk Pancakes" },
  { id: 6, category: "Food", src: "https://i.ibb.co/cKLy97ZJ/2026-03-16-00-22-58-prompt-1-Compatibility-Mode-Word.png", alt: "Table Setting" },
  { id: 7, category: "Food", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Avocado_toast_at_Voyager_Espresso_%2833134505776%29.jpg/1280px-Avocado_toast_at_Voyager_Espresso_%2833134505776%29.jpg", alt: "Avocado Toast" },
  { id: 8, category: "Drinks", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Orange_juice_1.jpg/960px-Orange_juice_1.jpg", alt: "Fresh Squeezed Juice" },
  { id: 9, category: "Favorites", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Gorgonzola_%2B_Bacon_Omelette_%40_Omelegg_%40_Amsterdam_%2816600947041%29.jpg/1280px-Gorgonzola_%2B_Bacon_Omelette_%40_Omelegg_%40_Amsterdam_%2816600947041%29.jpg", alt: "French Omelette" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages = activeTab === "All" 
    ? images 
    : images.filter(img => img.category === activeTab || (activeTab === "Favorites" && img.category === "Favorites"));

  return (
    <div className="w-full bg-cream pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-espresso mb-6"
          >
            Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-espresso/70 max-w-2xl mx-auto"
          >
            A glimpse into the Fredericksburg Brunch Co experience.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium uppercase tracking-wide transition-all",
                activeTab === cat
                  ? "bg-terracotta text-white"
                  : "bg-oat text-espresso hover:bg-terracotta/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                className="relative overflow-hidden rounded-2xl cursor-pointer group break-inside-avoid"
                onClick={() => setLightboxImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 sepia-[.2] contrast-105"
                  style={{ imageRendering: "high-quality" }}
                  referrerPolicy="no-referrer"
                />
                {/* Overlay to match theme colors */}
                <div className="absolute inset-0 bg-terracotta/10 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-espresso/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightboxImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/70 hover:text-white transition-colors"
              onClick={() => setLightboxImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={lightboxImage}
              alt="Lightbox"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
