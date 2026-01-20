import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Youtube, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = {
  shop: [
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Clothing", path: "/clothing" },
    { name: "Accessories", path: "/accessories" },
    { name: "Footwear", path: "/footwear" },
    { name: "Home Décor", path: "/home-decor" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Press", path: "/press" },
    { name: "Sustainability", path: "/sustainability" },
  ],
  support: [
    { name: "Contact", path: "/contact" },
    { name: "FAQs", path: "/faq" },
    { name: "Shipping & Returns", path: "/faq#shipping" },
    { name: "Size Guide", path: "/faq#sizing" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "#", name: "Instagram" },
  { icon: Facebook, href: "#", name: "Facebook" },
  { icon: Twitter, href: "#", name: "Twitter" },
  { icon: Youtube, href: "#", name: "Youtube" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-xl sm:text-2xl tracking-widest font-semibold">
                LUXORA
              </span>
              <span className="font-sans text-xs tracking-[0.3em] ml-2 opacity-70 font-light">
                LIFESTYLE
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6 sm:mb-8 max-w-sm">
              Elevating everyday moments with thoughtfully curated lifestyle
              essentials. Premium quality, timeless design.
            </p>
            <div className="flex items-center gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center transition-all duration-300 hover:bg-gold hover:border-gold hover:text-primary"
                  aria-label={social.name}
                >
                  <social.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-primary-foreground/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6">
            <div className="flex-shrink-0">
              <h4 className="font-serif text-lg sm:text-xl md:text-2xl mb-2">Join the Luxora Circle</h4>
              <p className="text-sm text-primary-foreground/70 max-w-md">
                Exclusive access to new arrivals and special offers.
              </p>
            </div>
            <div className="w-full lg:w-auto lg:min-w-[320px] xl:min-w-[400px]">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 h-11 sm:h-12 flex-1"
                />
                <Button variant="gold" size="lg" className="gap-2 h-11 sm:h-12 whitespace-nowrap px-4 sm:px-6">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-6 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-primary-foreground/50 text-center sm:text-left">
            © 2024 Luxora Lifestyle. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              to="/privacy"
              className="text-xs sm:text-sm text-primary-foreground/50 hover:text-gold transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs sm:text-sm text-primary-foreground/50 hover:text-gold transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
