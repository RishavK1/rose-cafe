import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import dessertImg from "@/assets/dessert-1.jpg";
import pastaImg from "@/assets/pasta-dish.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import beveragesImg from "@/assets/beverages.jpg";
import veganImg from "@/assets/vegan-bowl.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";

const galleryImages = [
  { src: cafeInterior, alt: "Rose Cafe Interior", tall: true },
  { src: dessertImg, alt: "Artisan Desserts" },
  { src: pastaImg, alt: "Fresh Pasta" },
  { src: pizzaImg, alt: "Wood-fired Pizza", tall: true },
  { src: beveragesImg, alt: "Signature Beverages" },
  { src: veganImg, alt: "Vegan Bowl" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background w-full overflow-hidden" ref={ref}>
      <motion.div
        className="section-container"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">Gallery</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
            Moments Worth <span className="text-gradient-rose">Sharing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Follow us on Instagram for daily inspiration and behind-the-scenes moments
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <div className="relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <span className="text-white font-medium text-lg">{image.alt}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button variant="hero" size="lg" asChild>
            <a
              href="https://instagram.com/rosecafedelhi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              <Instagram className="mr-2" size={20} />
              Follow @rosecafedelhi
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Gallery;
