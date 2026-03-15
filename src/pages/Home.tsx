import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Star, MapPin, Phone, Clock } from "lucide-react";

const heroImages = [
  "https://i.ibb.co/cKLy97ZJ/2026-03-16-00-22-58-prompt-1-Compatibility-Mode-Word.png",
  "https://i.ibb.co/605cWK8h/614776189-17915049531250341-2865096020189163084-n.jpg",
  "https://i.ibb.co/JWMWfJC1/471252724-122107701914674741-7758385787760054973-n.jpg",
  "https://i.ibb.co/bRHqSNFh/471440515-17870665719250341-8392407400883927212-n.jpg",
  "https://i.ibb.co/7xfSzhK4/471456637-17870665968250341-5838372499410743676-n.jpg"
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-espresso">
        <div className="absolute inset-0 z-0">
          <AnimatePresence>
            <motion.img
              key={currentImageIndex}
              src={heroImages[currentImageIndex]}
              alt="Fredericksburg Brunch Co"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover sepia-[.2] contrast-105"
              style={{ imageRendering: "high-quality" }}
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          {/* Overlay to match theme colors and ensure text readability */}
          <div className="absolute inset-0 bg-terracotta/20 mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 bg-espresso/40 mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-espresso/90 pointer-events-none" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight"
          >
            A Hidden Gem for Elevated Brunch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-cream/90 mb-10 max-w-2xl mx-auto font-light"
          >
            Discover the best brunch in Fredericksburg, TX. We pair fresh, locally sourced ingredients with warm Texas hospitality to create a morning experience you'll want to savor.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/menu" className="w-full sm:w-auto px-8 py-4 bg-terracotta text-white rounded-full font-medium tracking-wide uppercase hover:bg-terracotta-dark transition-colors">
              View Our Menu
            </Link>
            <a href="tel:+18303831028" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded-full font-medium tracking-wide uppercase hover:bg-white/20 transition-colors">
              Call to Order
            </a>
          </motion.div>
        </div>
      </section>

      {/* Welcome / Brand Story Preview */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-sm order-2 lg:order-1"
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
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
          </motion.div>
          
          <div className="text-center lg:text-left order-1 lg:order-2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-terracotta font-medium tracking-widest uppercase text-sm mb-4"
            >
              Welcome
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-espresso mb-8"
            >
              Small Space. Big Flavors.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-espresso/80 leading-relaxed mb-10"
            >
              Welcome to Fredericksburg Brunch Co, a charming local favorite where every plate is crafted with passion. Tucked away on South Adams Street, our cozy dining room is the perfect backdrop for catching up with friends or enjoying a quiet morning. From our velvety hollandaise to our pillowy beignets, we believe that high-quality, flavorful food should always come with a warm smile.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/about" className="inline-flex items-center justify-center px-8 py-3 border border-terracotta text-terracotta rounded-full font-medium uppercase tracking-wide hover:bg-terracotta hover:text-white transition-colors">
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Section */}
      <section className="py-24 px-6 bg-oat">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-terracotta font-medium tracking-widest uppercase text-sm mb-4">Signature Dishes</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-espresso">Brunch Worth Waking Up For</h3>
            <p className="mt-4 text-espresso/70 max-w-2xl mx-auto">A taste of what makes us a favorite local brunch spot in Fredericksburg.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Classic Beignets", desc: "Warm, pillowy, and generously dusted with powdered sugar. A sweet start to any morning.", price: "$8.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/BeignetsCafeDuMonde.jpg/1280px-BeignetsCafeDuMonde.jpg" },
              { name: "Traditional Eggs Benedict", desc: "Perfectly poached eggs and savory ham atop a toasted English muffin, draped in our rich, house-made hollandaise.", price: "$16.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Traditional_Eggs_Benedict.jpg/1280px-Traditional_Eggs_Benedict.jpg" },
              { name: "Buttermilk Pancakes", desc: "Golden, fluffy, and stacked high. Served with whipped butter and warm maple syrup.", price: "$14.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg/960px-Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg" },
              { name: "Avocado Toast", desc: "Thick-cut artisan bread topped with smashed avocado, a hint of citrus, and a perfectly cooked egg.", price: "$15.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Avocado_toast_at_Voyager_Espresso_%2833134505776%29.jpg/1280px-Avocado_toast_at_Voyager_Espresso_%2833134505776%29.jpg" },
              { name: "Biscuits with Gravy", desc: "Flaky, buttery house-baked biscuits smothered in our signature savory sausage gravy.", price: "$14.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Biscuits-and-gravy.jpg/1280px-Biscuits-and-gravy.jpg" },
              { name: "French Omelette", desc: "A delicate, classic fold filled with fresh herbs and premium cheeses, served with a side of crispy home fries.", price: "$16.00", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Gorgonzola_%2B_Bacon_Omelette_%40_Omelegg_%40_Amsterdam_%2816600947041%29.jpg/1280px-Gorgonzola_%2B_Bacon_Omelette_%40_Omelegg_%40_Amsterdam_%2816600947041%29.jpg" },
            ].map((dish, i) => (
              <motion.div 
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={dish.img} 
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 sepia-[.2] contrast-105"
                    style={{ imageRendering: "high-quality" }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay to match theme colors */}
                  <div className="absolute inset-0 bg-terracotta/10 mix-blend-multiply pointer-events-none" />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-serif text-xl text-espresso">{dish.name}</h4>
                    <span className="text-terracotta font-medium">{dish.price}</span>
                  </div>
                  <p className="text-espresso/70 text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/menu" className="inline-flex items-center justify-center px-8 py-4 bg-terracotta text-white rounded-full font-medium uppercase tracking-wide hover:bg-terracotta-dark transition-colors">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Guests Love Us Section */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-espresso mb-4">The Fredericksburg Brunch Co Experience</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Fresh Ingredients", desc: "We source the finest ingredients to ensure every bite is vibrant and flavorful." },
              { title: "Warm, Friendly Service", desc: "Enter as guests, leave as friends. Our staff is dedicated to making you feel right at home." },
              { title: "Big Flavor, Cozy Space", desc: "An intimate, boutique dining room that puts the focus entirely on the food and your company." },
              { title: "Unbeatable Quality", desc: "Elevated, chef-inspired plates offered at a reasonable price point ($20–$30 per person)." },
            ].map((feature, i) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-oat/50 rounded-2xl text-center"
              >
                <h4 className="font-serif text-xl text-espresso mb-4">{feature.title}</h4>
                <p className="text-espresso/70 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-24 px-6 bg-terracotta text-cream">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="fill-cream text-cream" size={24} />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-10">What Our Guests Are Saying</h2>
          <blockquote className="text-2xl md:text-3xl font-serif italic font-light leading-relaxed mb-12">
            "A diamond in the rough! The Eggs Royale were incredible and the staff made us feel like family. Easily the best breakfast and brunch in Fredericksburg, TX."
          </blockquote>
          <Link to="/reviews" className="inline-flex items-center justify-center px-8 py-3 border border-cream text-cream rounded-full font-medium uppercase tracking-wide hover:bg-cream hover:text-terracotta transition-colors">
            Read More Reviews
          </Link>
        </div>
      </section>

      {/* Hours & Location Section */}
      <section className="py-24 px-6 bg-oat">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-terracotta font-medium tracking-widest uppercase text-sm mb-4">Location</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-espresso mb-8">Join Us for Brunch</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-terracotta mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-espresso mb-2">Address</h4>
                  <p className="text-espresso/70">902 S Adams St,<br />Fredericksburg, TX 78624</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-terracotta mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-espresso mb-2">Phone</h4>
                  <p className="text-espresso/70">+1 830-383-1028</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="text-terracotta mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-espresso mb-2">Hours</h4>
                  <p className="text-espresso/70">
                    Friday — Wednesday<br />
                    8am — 2pm<br /><br />
                    Closed Thursday<br /><br />
                    <span className="font-medium text-terracotta">No Reservations</span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-cream rounded-xl inline-block">
              <p className="text-sm font-medium text-espresso uppercase tracking-wide">
                <span className="text-sage mr-2">✓</span> Dine-in & Takeaway Available
              </p>
              <p className="text-sm text-espresso/60 mt-1">
                (Please note: Delivery is currently unavailable)
              </p>
            </div>
          </div>
          
          <div className="h-[500px] bg-cream rounded-2xl overflow-hidden relative shadow-sm">
            <iframe 
              src="https://maps.google.com/maps?q=902%20S%20Adams%20St,%20Fredericksburg,%20TX%2078624&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
              className="grayscale-[0.3] contrast-100"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-cream text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-espresso mb-10">Come Discover Your New Favorite Brunch Spot</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://www.google.com/maps/place/902+S+Adams+St,+Fredericksburg,+TX+78624" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-terracotta text-white rounded-full font-medium tracking-wide uppercase hover:bg-terracotta-dark transition-colors">
              Get Directions
            </a>
            <a href="tel:+18303831028" className="w-full sm:w-auto px-8 py-4 border border-terracotta text-terracotta rounded-full font-medium tracking-wide uppercase hover:bg-terracotta hover:text-white transition-colors">
              Call to Order
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
