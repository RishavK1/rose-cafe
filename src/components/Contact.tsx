import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    name: "Malviya Nagar",
    address: "Ground Floor, Eldeco Centre, Metro Station, G6R & G7R1, Malviya Nagar, New Delhi, Delhi 110017",
    phone: "+91 98990 55665",
    mapUrl: "https://www.google.com/maps?q=Eldeco+Centre+Malviya+Nagar+Delhi",
  },
  {
    name: "Westend Marg",
    address: "Westend Marg, Saket, New Delhi",
    phone: "+91 98101 01132",
    mapUrl: "https://www.google.com/maps?q=Westend+Marg+Saket+Delhi",
  },
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/20 w-full overflow-hidden" ref={ref}>
      <motion.div
        className="section-container"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">Visit Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
            Find Your <span className="text-gradient-rose">Nearest Location</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Two convenient locations in Delhi, both easily accessible by metro
          </p>
        </div>

        {/* Locations */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="h-full shadow-elegant border-border/50 hover-lift">
                <CardContent className="p-8 space-y-6">
                  <h3 className="text-2xl font-display font-bold text-foreground">{location.name}</h3>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 text-muted-foreground">
                      <MapPin className="text-accent mt-1 flex-shrink-0" size={20} />
                      <span className="text-sm leading-relaxed">{location.address}</span>
                    </div>

                    <a
                      href={`tel:${location.phone.replace(/\s/g, "")}`}
                      className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <Phone size={20} className="group-hover:scale-110 transition-transform" />
                      <span>{location.phone}</span>
                    </a>

                    <div className="flex items-center space-x-3 text-muted-foreground">
                      <Clock className="text-accent" size={20} />
                      <span>12:00 PM – 11:00 PM (Daily)</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    asChild
                  >
                    <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation className="mr-2" size={18} />
                      Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
            Have Questions? We're Here to Help
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're planning a private event, have dietary questions, or just want to say hello — we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:rosecafedelhi@gmail.com">
                <Mail className="mr-2" size={18} />
                Email Us
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+919899055665">
                <Phone className="mr-2" size={18} />
                Call Now
              </a>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
