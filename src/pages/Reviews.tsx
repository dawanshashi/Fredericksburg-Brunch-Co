import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    text: "A true hidden gem! The space is small and cozy, but the flavors are massive. The Eggs Royale were cooked to absolute perfection. Best brunch in Fredericksburg, TX, hands down.",
    author: "Sarah M.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    text: "The staff here is incredibly warm and welcoming. You can taste the fresh ingredients in every bite. The beignets are a must-order!",
    author: "James L.",
    date: "1 month ago"
  },
  {
    id: 3,
    text: "Such a wonderful brunch experience. High-quality food at very reasonable prices. The Benedict Neptune and the home fries were out of this world. We will definitely be back!",
    author: "Emily R.",
    date: "3 weeks ago"
  },
  {
    id: 4,
    text: "If you are looking for brunch near me in Fredericksburg, stop looking and come here. It's a diamond in the rough. Excellent service and the French Omelette was divine.",
    author: "Michael T.",
    date: "2 months ago"
  },
  {
    id: 5,
    text: "Don't let the small space fool you—the flavors here are absolutely incredible. The biscuits and gravy were the best I've had in Texas. A true hidden gem!",
    author: "Jessica W.",
    date: "1 week ago"
  },
  {
    id: 6,
    text: "The warmest staff and the freshest ingredients. We stumbled upon this place looking for a local brunch spot in Fredericksburg and were blown away by the quality and the reasonable prices.",
    author: "David K.",
    date: "3 months ago"
  }
];

export default function Reviews() {
  return (
    <div className="w-full bg-oat pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-espresso mb-6"
          >
            Loved by Locals & Travelers Alike
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-espresso/70 max-w-2xl mx-auto"
          >
            With a 4.4-star rating from over 150 reviews, discover why guests call us a diamond in the rough.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-cream p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-terracotta text-terracotta" size={20} />
                ))}
              </div>
              <p className="text-espresso/80 leading-relaxed italic mb-8">"{review.text}"</p>
              <div className="flex justify-between items-center text-sm">
                <span className="font-serif text-espresso font-medium text-lg">{review.author}</span>
                <span className="text-espresso/50">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-cream p-12 rounded-3xl max-w-4xl mx-auto shadow-sm"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-espresso mb-6">Ready to taste it for yourself?</h2>
          <a href="https://www.google.com/maps/place/902+S+Adams+St,+Fredericksburg,+TX+78624" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-terracotta text-white rounded-full font-medium uppercase tracking-wide hover:bg-terracotta-dark transition-colors">
            Get Directions
          </a>
        </motion.div>
      </div>
    </div>
  );
}
