import { motion } from "motion/react";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full bg-cream pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-espresso mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-espresso/70 max-w-2xl mx-auto"
          >
            We'd love to hear from you. Whether you're planning a visit or placing a takeaway order, our team is ready to help.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12 bg-oat p-10 rounded-3xl"
          >
            <div>
              <h2 className="text-3xl font-serif text-espresso mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-terracotta mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1">Visit Us</h4>
                    <p className="text-espresso/70">902 S Adams St,<br />Fredericksburg, TX 78624<br />United States</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="text-terracotta mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1">Call Us</h4>
                    <p className="text-espresso/70">+1 830-383-1028</p>
                    <p className="text-sm text-espresso/50 mt-1">(Call for takeaway orders or inquiries)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-terracotta mt-1 shrink-0" size={24} />
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1">Hours</h4>
                    <p className="text-espresso/70">
                      Friday — Wednesday<br />
                      8am — 2pm<br /><br />
                      Closed Thursday<br /><br />
                      <span className="font-medium text-terracotta">No Reservations</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-espresso/10">
              <p className="text-sm font-medium text-espresso uppercase tracking-wide mb-2">
                <span className="text-sage mr-2">✓</span> Dine-in & Takeaway Available
              </p>
              <p className="text-sm text-espresso/60">
                (Please note: Delivery is currently unavailable)
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-10 rounded-3xl shadow-sm border border-oat"
          >
            <h2 className="text-3xl font-serif text-espresso mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-espresso/70 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-lg border border-oat bg-cream/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-espresso/70 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-lg border border-oat bg-cream/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-espresso/70 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-lg border border-oat bg-cream/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-espresso/70 mb-2">Subject</label>
                  <select 
                    id="subject" 
                    className="w-full px-4 py-3 rounded-lg border border-oat bg-cream/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow text-espresso"
                  >
                    <option>General Inquiry</option>
                    <option>Private Event Inquiry</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-espresso/70 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-oat bg-cream/50 focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-terracotta text-white rounded-xl font-medium uppercase tracking-wide hover:bg-terracotta-dark transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h-[500px] bg-oat rounded-3xl overflow-hidden relative shadow-sm"
        >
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
        </motion.div>
      </div>
    </div>
  );
}
