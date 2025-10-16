import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import dessertImg from "@/assets/dessert-1.jpg";
import pastaImg from "@/assets/pasta-dish.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import beveragesImg from "@/assets/beverages.jpg";
import veganImg from "@/assets/vegan-bowl.jpg";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

const menuCategories = {
  desserts: [
    {
      name: "Rose Layer Cake",
      description: "Delicate layers of rose-infused sponge with fresh cream and berries",
      price: "₹450",
      image: dessertImg,
    },
    {
      name: "Seasonal Tart",
      description: "Fresh fruit tart with pastry cream and edible flowers",
      price: "₹380",
      image: dessertImg,
    },
  ],
  pasta: [
    {
      name: "Herb Linguine",
      description: "Fresh pasta with cherry tomatoes, herbs, and garlic olive oil",
      price: "₹520",
      image: pastaImg,
    },
    {
      name: "Margherita Pizza",
      description: "Wood-fired pizza with mozzarella, fresh basil, and tomatoes",
      price: "₹580",
      image: pizzaImg,
    },
  ],
  beverages: [
    {
      name: "Rose Latte",
      description: "Signature rose-infused latte with floral notes",
      price: "₹280",
      image: beveragesImg,
    },
    {
      name: "Fresh Fruit Coolers",
      description: "Seasonal fruit refreshers with mint and citrus",
      price: "₹220",
      image: beveragesImg,
    },
  ],
  vegan: [
    {
      name: "Quinoa Buddha Bowl",
      description: "Colorful bowl with roasted vegetables, avocado, and tahini dressing",
      price: "₹480",
      image: veganImg,
    },
    {
      name: "Vegan Chocolate Cake",
      description: "Rich, moist chocolate cake made without dairy or eggs",
      price: "₹390",
      image: veganImg,
    },
  ],
};

const MenuCard = ({ item }: { item: MenuItem }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Card className="overflow-hidden h-full hover:shadow-hover transition-all duration-300 border-border/50">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-sm line-clamp-2">{item.description}</p>
          </div>
        </div>
        <CardContent className="p-6 space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-accent transition-colors">
              {item.name}
            </h3>
            <span className="text-lg font-semibold text-accent">{item.price}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState("desserts");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="menu" className="py-20 md:py-32 bg-background w-full overflow-hidden" ref={ref}>
      <motion.div
        className="section-container"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">Our Menu</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
            Crafted with <span className="text-gradient-rose">Love & Care</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From home-baked desserts to globally-inspired plates, every dish tells a story
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full max-w-3xl mx-auto grid grid-cols-2 lg:grid-cols-4 h-auto gap-2 bg-secondary/50 p-2 rounded-xl mb-12">
            <TabsTrigger value="desserts" className="data-[state=active]:bg-white data-[state=active]:text-accent py-3 rounded-lg text-xs sm:text-sm">
              Desserts
            </TabsTrigger>
            <TabsTrigger value="pasta" className="data-[state=active]:bg-white data-[state=active]:text-accent py-3 rounded-lg text-xs sm:text-sm">
              Pasta & Pizza
            </TabsTrigger>
            <TabsTrigger value="beverages" className="data-[state=active]:bg-white data-[state=active]:text-accent py-3 rounded-lg text-xs sm:text-sm">
              Beverages
            </TabsTrigger>
            <TabsTrigger value="vegan" className="data-[state=active]:bg-white data-[state=active]:text-accent py-3 rounded-lg text-xs sm:text-sm">
              Vegan Menu
            </TabsTrigger>
          </TabsList>

          {Object.entries(menuCategories).map(([key, items]) => (
            <TabsContent key={key} value={key} className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                {items.map((item) => (
                  <MenuCard key={item.name} item={item} />
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">Cost for two: ₹1,700 – ₹2,200</p>
          <Button variant="hero" size="lg">
            <ExternalLink className="mr-2" size={18} />
            View Full Menu
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Menu;
