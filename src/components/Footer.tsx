import { Instagram, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border w-full overflow-hidden">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-foreground">Rose Cafe</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A pastel pause in the city. Home-baked desserts, light global plates, and a floral vintage vibe.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://instagram.com/rosecafedelhi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:rosecafedelhi@gmail.com"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="tel:+919899055665"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#menu" className="text-muted-foreground hover:text-accent transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#reservations" className="text-muted-foreground hover:text-accent transition-colors">
                  Reservations
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-muted-foreground hover:text-accent transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Locations</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div>
                <div className="font-medium text-foreground">Malviya Nagar</div>
                <a href="tel:+919899055665" className="hover:text-accent transition-colors">
                  +91 98990 55665
                </a>
              </div>
              <div>
                <div className="font-medium text-foreground">Westend Marg</div>
                <a href="tel:+919810101132" className="hover:text-accent transition-colors">
                  +91 98101 01132
                </a>
              </div>
              <div className="pt-2">
                <div className="font-medium text-foreground">Hours</div>
                <div>12:00 PM – 11:00 PM (Daily)</div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Stay Connected</h4>
            <p className="text-sm text-muted-foreground">
              Subscribe for updates on seasonal menus, events, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="flex-1"
              />
              <Button variant="hero" size="default" className="sm:w-auto w-full">
                Join
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Rose Cafe • Malviya Nagar & Saket • rosecafedelhi@gmail.com</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
