import { motion } from "motion/react";

export default function About() {
  return (
    <div className="w-full bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-terracotta font-medium tracking-widest uppercase text-sm mb-4">Our Story</h2>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-espresso leading-tight mb-6">
                A Passion for Great Food and Warm Hospitality
              </h1>
              <p className="text-lg text-espresso/80 leading-relaxed">
                At Fredericksburg Brunch Co, we believe that brunch is more than just a meal—it's a ritual. Nestled in the heart of Fredericksburg, we set out to create a space where locals and visitors alike could gather over exceptional food in a welcoming, intimate setting. We are proud to be known as a hidden gem, a place where the dining room may be small, but the flavors are undeniably big.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-espresso mb-4">What Makes Us Special</h3>
              <p className="text-lg text-espresso/80 leading-relaxed">
                We don't believe in cutting corners. From the delicate fold of our French Omelette to the rich, complex flavors of our Benedict Neptune, every dish is crafted with care. We pair premium, elevated ingredients with the comforting familiarity of classic brunch fare, offering a menu that surprises and delights at a price that respects our guests.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-serif text-espresso mb-4">Hospitality & Quality</h3>
              <p className="text-lg text-espresso/80 leading-relaxed">
                To us, true hospitality means treating every guest like family. Our staff is dedicated to providing a warm, attentive experience from the moment you walk through our doors. Whether you're joining us for a quick weekday takeaway or a leisurely weekend dine-in experience, our goal is to make Fredericksburg Brunch Co your absolute favorite brunch restaurant in town.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] lg:h-[800px] rounded-2xl overflow-hidden shadow-sm"
          >
            <img 
              src="https://i.ibb.co/cK3dMPx1/471148712-122107199222674741-8102846258339964684-n.jpg" 
              alt="Fredericksburg Brunch Co Interior" 
              className="w-full h-full object-cover sepia-[.2] contrast-105"
              style={{ imageRendering: "high-quality" }}
              referrerPolicy="no-referrer"
            />
            {/* Overlays to match the warm, earthy theme colors */}
            <div className="absolute inset-0 bg-terracotta/10 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="font-serif text-2xl italic">"Small Space. Big Flavors."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
