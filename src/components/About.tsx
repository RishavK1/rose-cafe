import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import cafeInterior from "@/assets/cafe-interior.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.2, 0.9, 0.25, 1] as any },
    },
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20 w-full overflow-hidden" ref={ref}>
      <motion.div
        className="section-container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div variants={itemVariants} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform group-hover:scale-105 transition-transform duration-500 blur-xl" />
            <img
              src={cafeInterior}
              alt="Rose Cafe Interior"
              className="relative rounded-2xl shadow-elegant w-full h-auto object-cover hover-lift"
            />
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent">Our Story</span>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mt-2" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              Where Comfort Meets <span className="text-gradient-rose">Elegance</span>
            </h2>

            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Tucked beside the metro, Rose Cafe blends a vintage floral aesthetic with fresh global plates and desserts made in-house. Our cozy seating and ever-changing dessert counter create a warm, welcoming atmosphere for every guest.
              </p>
              <p>
                We believe in crafting experiences that nourish both body and soul — from our seasonally-inspired menu to our thoughtfully curated vegan-friendly choices. Every dish is prepared with love, every corner designed to inspire.
              </p>
            </div>

            {/* Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              <div className="space-y-2 text-center sm:text-left">
                <div className="text-3xl md:text-4xl font-display font-bold text-accent">2015</div>
                <div className="text-sm text-muted-foreground">Opened our doors in Malviya Nagar</div>
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <div className="text-3xl md:text-4xl font-display font-bold text-accent">100+</div>
                <div className="text-sm text-muted-foreground">Menu items including vegan options</div>
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <div className="text-3xl md:text-4xl font-display font-bold text-accent">12-11</div>
                <div className="text-sm text-muted-foreground">Open daily for lunch & dinner</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
