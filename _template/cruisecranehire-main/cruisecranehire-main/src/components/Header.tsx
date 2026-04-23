import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-secondary shadow-lg">
      {/* Top bar */}
      <div className="bg-primary">
        <div className="container flex items-center justify-between py-1.5 text-sm font-semibold text-primary-foreground">
          <span className="hidden sm:inline">Crane Hire Ireland – Roscommon, Westmeath &amp; Surrounding Counties</span>
          <a href="tel:0868696005" className="flex items-center gap-1.5 font-heading text-base tracking-wide">
            <Phone className="h-4 w-4" />
            086 869 6005
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="font-heading text-2xl font-bold text-primary">
          CRUISE<span className="text-secondary-foreground"> CRANE HIRE</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`font-heading text-sm tracking-wider transition-colors hover:text-primary ${
                location.pathname === l.to ? "text-primary" : "text-secondary-foreground"
              }`}
            >
              {l.label.toUpperCase()}
            </Link>
          ))}
          <a
            href="/contact"
            className="rounded bg-primary px-5 py-2 font-heading text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
          >
            REQUEST A QUOTE
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-secondary-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-secondary border-t border-border/20 pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block px-6 py-3 font-heading text-sm tracking-wider transition-colors hover:text-primary ${
                location.pathname === l.to ? "text-primary" : "text-secondary-foreground"
              }`}
            >
              {l.label.toUpperCase()}
            </Link>
          ))}
          <div className="px-6 pt-2">
            <a
              href="/contact"
              className="block text-center rounded bg-primary px-5 py-2.5 font-heading text-sm font-semibold text-primary-foreground"
            >
              REQUEST A QUOTE
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
