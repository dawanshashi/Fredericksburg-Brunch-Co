import { motion } from "motion/react";

const menuCategories = [
  {
    title: "Starters",
    items: [
      { name: "Escargot", desc: "Garlic compound butter, breadcrumbs, toast", price: "17" },
      { name: "Crab Cakes", desc: "Blue crab, lemon, breadcrumbs, side tartar", price: "19" },
      { name: "Truffle Parm Frites", desc: "French fries, truffle zest, parmesan", price: "15" }
    ]
  },
  {
    title: "Salads",
    items: [
      { name: "Caesar Salad", desc: "Romaine lettuce, grilled chicken, cherry tomato, red onion, parmesan, croutons, caesar dressing", price: "15" },
      { name: "Pear & Date Salad", desc: "Frisée lettuce, bacon, date, pear, gorgonzola, red onion, champagne vinaigrette", price: "17" },
      { name: "FBG Peach Salad", desc: "Spring mix, prosciutto, grilled peach, pecan, cherry tomato, burrata, balsamic vinaigrette", price: "17" }
    ]
  },
  {
    title: "Sandwiches",
    items: [
      { name: "Croque Madame", desc: "Sourdough, ham, gruyere, bechamel, egg, side potatoes", price: "17" },
      { name: "Monte Cristo", desc: "French toast, ham, gruyere, powder sugar, side jam, side potatoes", price: "16" },
      { name: "Avocado Toast", desc: "Sourdough, avocado mash, egg, cherry tomato, red onion, micro greens, side frisée salad", price: "14" },
      { name: "Ham and Brie", desc: "Baguette, in house carved ham, brie, peach and pepper jam, side fries or salad", price: "16" },
      { name: "Roasted Mushroom Sandwich", desc: "Sourdough, roasted portobello mushroom, swiss, arugula, truffle lemon aioli, side fries or salad", price: "16" },
      { name: "Chicken Club", desc: "Wheat, mayo, grilled chicken, bacon, cheddar, lettuce, tomato, onion, side fries or salad", price: "16" },
      { name: "Cheeseburger", desc: "Bun, 8oz beef patty, cheddar, lettuce, tomato, onion, pickles, side fries or salad", price: "16" },
      { name: "FBC Burger", desc: "Bun, 8oz beef patty, gruyere, bacon, egg, lettuce, tomato, onion, side fries or salad", price: "18" },
      { name: "Peach Jam Burger", desc: "Bun, 8oz beef patty, goat cheese, peach and pepper jam, arugula, tomato, side fries or salad", price: "18" }
    ]
  },
  {
    title: "Classics",
    items: [
      { name: "Homestyle Breakfast", desc: "2 eggs, bacon or sausage, potatoes, wheat or sourdough toast", price: "15" },
      { name: "FBC Breakfast", desc: "2 eggs, bacon or sausage, potatoes, pancake or french toast", price: "16" },
      { name: "Pancakes", desc: "3 buttermilk pancakes, side bacon or sausage or fruit", price: "15" },
      { name: "Strawberry Cheesecake Pancakes", desc: "3 buttermilk pancakes, cheesecake, fresh strawberries, side bacon or sausage or fruit", price: "17" },
      { name: "French Toast", desc: "3 texas toast french toast, side bacon or sausage or fruit", price: "15" },
      { name: "Biscuit & Gravy", desc: "2 eggs, biscuit, sausage gravy, potatoes, bacon or sausage", price: "16" }
    ]
  },
  {
    title: "Omelettes",
    items: [
      { name: "French Omelette", desc: "Butter, hollandaise, chives, side frisée salad", price: "14" },
      { name: "Country Omelette", desc: "Bacon, sausage, ham, cheddar, side potatoes, side wheat or sourdough", price: "16" },
      { name: "Veggie Omelette", desc: "Spinach, tomato, onion, mushroom, avocado, swiss, side potatoes, side wheat or sourdough", price: "15" },
      { name: "FBC Omelette", desc: "Ham, prosciutto, onion, tomato, gruyere, hollandaise, side potatoes, side wheat or sourdough", price: "17" }
    ]
  },
  {
    title: "Specialties",
    items: [
      { name: "Eggs Benedict", desc: "Poached eggs, english muffin, ham, gruyere, hollandaise, chives, side potatoes and fruit", price: "18" },
      { name: "Eggs Royale", desc: "Poached eggs, english muffin, smoked salmon, cream cheese, capers, hollandaise, side potatoes and fruit", price: "20" },
      { name: "Eggs Neptune", desc: "Poached eggs, english muffin, crab cakes, sautéed spinach, hollandaise, side potatoes and fruit", price: "22" },
      { name: "Steak & Eggs", desc: "12oz ribeye, 2 eggs, potatoes", price: "32" },
      { name: "Caprese Flatbread", desc: "Flatbread, mozzarella, heirloom tomato, goat cheese, pesto, balsamic glaze", price: "16" },
      { name: "Chicken Bacon Ranch Flatbread", desc: "Flatbread, mozzarella, brie, chicken, bacon, ranch-style seasoning, arugula", price: "18" },
      { name: "Steak Frites", desc: "12oz ribeye, french fries, truffle lemon aioli", price: "30" }
    ]
  },
  {
    title: "Sweets",
    items: [
      { name: "Iker's Beignets", desc: "Warm, pillowy, and generously dusted with powdered sugar", price: "9" },
      { name: "Macarons", desc: "Assorted flavors", price: "12" },
      { name: "Crème Brûlée", desc: "Classic vanilla bean custard with caramelized sugar crust", price: "10" }
    ]
  },
  {
    title: "Sides",
    items: [
      { name: "Bacon / Sausage", desc: "Side portion", price: "5" },
      { name: "Potatoes / French Fries", desc: "Side portion", price: "5" },
      { name: "Toast / Muffin / Biscuit", desc: "Side portion", price: "3" },
      { name: "Pancake / French Toast", desc: "Side portion", price: "4" },
      { name: "Fruit", desc: "Side portion", price: "5" },
      { name: "Egg", desc: "One egg prepared your way", price: "3" }
    ]
  },
  {
    title: "Kids",
    items: [
      { name: "Kids Breakfast", desc: "1 egg, potatoes, bacon or fruit", price: "11" },
      { name: "Kids Pancake", desc: "1 pancake, bacon or fruit", price: "9" },
      { name: "Cheeseburger", desc: "Bun, cheddar, pickles, side fruit or fries", price: "11" },
      { name: "Grilled Cheese", desc: "Sourdough, cheddar, side fruit or fries", price: "10" }
    ]
  },
  {
    title: "Mimosas & Spritzes",
    items: [
      { name: "OJ Mimosa", desc: "Orange juice, blanc de blancs", price: "9" },
      { name: "Grapefruit Mimosa", desc: "Grapefruit juice, blanc de blancs", price: "9" },
      { name: "Pomm Mimosa", desc: "Pomegranate juice, blanc de blancs", price: "10" },
      { name: "Peach Bellini", desc: "Peach puree, blanc de blancs", price: "10" },
      { name: "Aperol Spritz", desc: "Aperol, prosecco, soda water, orange slice", price: "15" },
      { name: "Lillet Spritz", desc: "Lillet blanc, prosecco, soda water, orange slice", price: "15" },
      { name: "Campari Spritz", desc: "Campari, prosecco, soda water, orange slice", price: "15" },
      { name: "Hugo Spritz", desc: "St. Germain, prosecco, soda water, mint, lemon slice", price: "14" }
    ]
  },
  {
    title: "Martinis & Classics",
    items: [
      { name: "Classic Martini", desc: "Gin, dry vermouth, lemon peel", price: "14" },
      { name: "Espresso Martini", desc: "Vodka, kahlua, espresso", price: "14" },
      { name: "Dirty Martini", desc: "Vodka, dry vermouth, olive brine, olives", price: "14" },
      { name: "Matcha Martini", desc: "Gin, frangelico, matcha", price: "15" },
      { name: "Carajillo", desc: "Liquor 43, espresso", price: "15" },
      { name: "Bloody Mary", desc: "Vodka, bloody mix, lime juice, celery, olives", price: "15" },
      { name: "Old Fashioned", desc: "Bourbon, sugar, angostura bitters, orange peel, cherry", price: "15" },
      { name: "Negroni", desc: "Gin, campari, sweet vermouth, orange peel", price: "14" },
      { name: "Irish Coffee", desc: "Irish whiskey, kahlua, coffee, sugar, whipped cream", price: "15" },
      { name: "Margarita", desc: "Tequila, naranja orange liqueur, agave nectar, lime juice", price: "15" },
      { name: "Hot Toddy", desc: "Whiskey, hot water, lemon juice, honey, cinnamon stick", price: "12" },
      { name: "French 75", desc: "Gin, blanc de blancs, simple syrup, lemon peel", price: "15" }
    ]
  },
  {
    title: "Wine",
    items: [
      { name: "Sparkling", desc: "Charles de Fère (10/40), Cave des Hautes-Côtes (13/52), Joseph Perrier (90), Perrier-Jouët (102)", price: "10 - 102" },
      { name: "Whites", desc: "Domaine Du Héron (11/44), Patient Cottat (9/36), Vignerons Ardéchois (12/48), Ceretto (11/44)", price: "9 - 48" },
      { name: "Rosé", desc: "Château de Berne Romance (11/44)", price: "11/44" },
      { name: "Reds", desc: "Château Pascaud (10/40), Bouchard Aîné & Fils (9/36), Raymond Vineyards (12/48)", price: "9 - 48" }
    ]
  },
  {
    title: "Drinks",
    items: [
      { name: "Coffee", desc: "Locally roasted", price: "3" },
      { name: "Espresso", desc: "Double shot", price: "4" },
      { name: "Americano", desc: "Espresso with hot water", price: "4" },
      { name: "Cappuccino", desc: "Espresso with steamed milk foam", price: "6" },
      { name: "Latte / Iced Latte", desc: "Espresso with steamed milk", price: "6" },
      { name: "Hot Tea / Iced Tea", desc: "Assorted selections", price: "3" },
      { name: "Orange / Apple Juice", desc: "Fresh juices", price: "4" },
      { name: "Sodas & Lemonade", desc: "Coke, Diet Coke, Sprite, Dr Pepper, Lemonade", price: "3" }
    ]
  }
];

export default function Menu() {
  return (
    <div className="w-full bg-cream pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-espresso mb-6"
          >
            Our Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-espresso/70 max-w-2xl mx-auto"
          >
            Thoughtfully prepared, beautifully plated. Explore our selection of sweet and savory brunch favorites.
          </motion.p>
        </div>

        <div className="space-y-24">
          {menuCategories.map((category, i) => (
            <motion.section 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-6 mb-12">
                <h2 className="text-3xl font-serif text-terracotta whitespace-nowrap">{category.title}</h2>
                <div className="h-px bg-oat w-full flex-grow"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {category.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-serif text-espresso group-hover:text-terracotta transition-colors">{item.name}</h3>
                      <div className="flex-grow border-b border-dotted border-oat mx-4 relative top-[-6px]"></div>
                      <span className="text-lg font-medium text-espresso">{item.price}</span>
                    </div>
                    <p className="text-espresso/70 text-sm leading-relaxed pr-8">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
