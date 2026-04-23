import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container py-12 grid gap-8 md:grid-cols-3">
      <div>
        <h3 className="text-xl text-primary mb-4">Cruise Crane Hire</h3>
        <p className="text-sm text-secondary-foreground/70 leading-relaxed">
          Professional crane hire and lifting services across Roscommon, Westmeath and surrounding counties. Safety-focused, reliable and dependable.
        </p>
      </div>
      <div>
        <h3 className="text-xl text-primary mb-4">Quick Links</h3>
        <nav className="flex flex-col gap-2 text-sm">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
          <Link to="/about" className="hover:text-primary transition-colors">About</Link>
          <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>
      </div>
      <div>
        <h3 className="text-xl text-primary mb-4">Contact</h3>
        <div className="flex flex-col gap-3 text-sm">
          <a href="tel:0868696005" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="h-4 w-4 text-primary" /> 086 869 6005
          </a>
          <a href="mailto:cruisecranehire@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="h-4 w-4 text-primary" /> cruisecranehire@gmail.com
          </a>
          <span className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            Hillcrest House, Ballydangan, Athlone, Co. Roscommon
          </span>
        </div>
      </div>
    </div>
    <div className="border-t border-secondary-foreground/10">
      <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-secondary-foreground/50">
        <span>© {new Date().getFullYear()} Cruise Crane Hire. All rights reserved.</span>
        <span>Service Areas: Roscommon · Westmeath · Longford · Galway · Offaly</span>
        <span>Crane Hire Ireland</span>
      </div>
    </div>
  </footer>
);

export default Footer;
