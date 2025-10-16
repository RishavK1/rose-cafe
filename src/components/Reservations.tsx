import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Phone, Mail, Download } from "lucide-react";

const Reservations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="reservations" className="py-12 sm:py-20 md:py-32 bg-gradient-to-b from-secondary/20 to-background w-full overflow-hidden" ref={ref}>
      <motion.div
        className="section-container px-3 sm:px-4 md:px-6 lg:px-8"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">
          {/* Reservations */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full"
          >
            <Card className="shadow-elegant border-border/50 w-full overflow-hidden">
              <CardHeader className="p-3 sm:p-4 md:p-6">
                <CardTitle className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
                  Reserve Your Table
                </CardTitle>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1">Join us for a memorable dining experience</p>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-6">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center space-x-2 sm:space-x-3 text-muted-foreground">
                    <Calendar className="text-accent flex-shrink-0" size={18} />
                    <span className="text-xs sm:text-sm md:text-base">Open daily: 12:00 PM – 11:00 PM</span>
                  </div>
                  <div className="flex items-center space-x-2 sm:space-x-3 text-muted-foreground">
                    <Users className="text-accent flex-shrink-0" size={18} />
                    <span className="text-xs sm:text-sm md:text-base">Accommodating groups of all sizes</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 sm:pt-6 space-y-3 sm:space-y-4">
                  <h4 className="font-semibold text-sm sm:text-base md:text-lg">Contact Us</h4>
                  <div className="space-y-2 sm:space-y-3">
                    <a
                      href="tel:+919899055665"
                      className="flex items-start space-x-2 sm:space-x-3 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <Phone size={16} className="group-hover:scale-110 transition-transform flex-shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-medium text-foreground">Malviya Nagar</div>
                        <div className="text-xs sm:text-sm md:text-base break-words">+91 98990 55665</div>
                      </div>
                    </a>
                    <a
                      href="tel:+919810101132"
                      className="flex items-start space-x-2 sm:space-x-3 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <Phone size={16} className="group-hover:scale-110 transition-transform flex-shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs sm:text-sm font-medium text-foreground">Westend Marg</div>
                        <div className="text-xs sm:text-sm md:text-base break-words">+91 98101 01132</div>
                      </div>
                    </a>
                    <a
                      href="mailto:rosecafedelhi@gmail.com"
                      className="flex items-start space-x-2 sm:space-x-3 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <Mail size={16} className="group-hover:scale-110 transition-transform flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm md:text-base break-all min-w-0">rosecafedelhi@gmail.com</span>
                    </a>
                  </div>
                </div>

                <div className="pt-3 sm:pt-4">
                  <Button variant="hero" size="lg" className="w-full text-xs sm:text-sm md:text-base py-2 sm:py-3 h-auto">
                    <Phone className="mr-1.5 sm:mr-2 flex-shrink-0" size={16} />
                    <span>Call to Reserve</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Private Events */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full"
          >
            <Card className="shadow-elegant border-border/50 h-full bg-gradient-to-br from-primary/5 to-accent/5 w-full overflow-hidden">
              <CardHeader className="p-3 sm:p-4 md:p-6">
                <CardTitle className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-foreground leading-tight">
                  Private Events
                </CardTitle>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-1">Host your special moments with us</p>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-6">
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                    From intimate gatherings to grand celebrations, Rose Cafe provides the perfect backdrop for your special occasions. Our vintage-modern aesthetic and personalized service create unforgettable memories.
                  </p>

                  <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 md:p-6 space-y-2 sm:space-y-3">
                    <h4 className="font-semibold text-sm sm:text-base md:text-lg">Perfect For:</h4>
                    <ul className="space-y-1.5 sm:space-y-2 text-muted-foreground text-xs sm:text-sm md:text-base">
                      <li className="flex items-start leading-relaxed">
                        <span className="text-accent mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5">•</span>
                        <span>Birthday celebrations & anniversaries</span>
                      </li>
                      <li className="flex items-start leading-relaxed">
                        <span className="text-accent mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5">•</span>
                        <span>Corporate events & team gatherings</span>
                      </li>
                      <li className="flex items-start leading-relaxed">
                        <span className="text-accent mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5">•</span>
                        <span>Bridal showers & engagement parties</span>
                      </li>
                      <li className="flex items-start leading-relaxed">
                        <span className="text-accent mr-1.5 sm:mr-2 flex-shrink-0 mt-0.5">•</span>
                        <span>Art exhibitions & creative workshops</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3 pt-3 sm:pt-4">
                  <Button variant="outline" size="lg" className="w-full text-xs sm:text-sm md:text-base py-2 sm:py-3 h-auto">
                    <Download className="mr-1.5 sm:mr-2 flex-shrink-0" size={16} />
                    <span className="truncate">Download Event Brochure</span>
                  </Button>
                  <Button variant="rose" size="lg" className="w-full text-xs sm:text-sm md:text-base py-2 sm:py-3 h-auto">
                    <Mail className="mr-1.5 sm:mr-2 flex-shrink-0" size={16} />
                    <span className="truncate">Request Event Quote</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Reservations;
