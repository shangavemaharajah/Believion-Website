import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/a01da78b-e2a6-4368-8a64-bfa852bbf915.jpg";

const footerLinks = {
  services: [
    { name: "Migration Services", href: "/migration-services" },
    { name: "IT Services", href: "/it-services" },
    { name: "BPO Services", href: "/bpo-services" },
    { name: "Consultation", href: "/contact" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Blog", href: "#" },
  ],
  destinations: [
    { name: "Germany", href: "/country" },
    { name: "United Kingdom", href: "/country" },
    { name: "France", href: "/country" },
    { name: "Latvia", href: "/country" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/Believionlk?mibextid=ZbWKwL" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/believion/" },
  { icon: Instagram, href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-20 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
              <img src={logo} alt="Believion Logo" className="w-10 h-10 rounded-xl" />
              <span className="font-display font-bold text-xl">Believion</span>
            </a>
            <p className="text-background/70 text-sm mb-6">
              Transforming dreams into reality through global education, migration, IT & BPO solutions.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-background/70 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-background/70 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display font-semibold mb-4">Destinations</h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-background/70 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-primary" />
                <a href="tel:+94740804612" className="text-background/70 hover:text-primary transition-colors text-sm">
                  +94 74 080 4612
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-primary" />
                <a href="mailto:info@believion.lk" className="text-background/70 hover:text-primary transition-colors text-sm">
                  info@believion.lk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                <span className="text-background/70 text-sm">
                  331 Main Road Pandiruppu, Kalmunai 32300, Sri Lanka
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Believion Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacypolicy" className="text-background/50 hover:text-primary transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="text-background/50 hover:text-primary transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
