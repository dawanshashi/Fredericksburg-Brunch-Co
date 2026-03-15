import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Instagram, Facebook, MapPin, Phone } from "lucide-react";
import { cn } from "../lib/utils";

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Reviews", path: "/reviews" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled || location.pathname !== "/"
            ? "bg-cream/95 backdrop-blur-md shadow-sm py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link
            to="/"
            className={cn(
              "font-serif text-2xl font-semibold tracking-tight transition-colors",
              isScrolled || location.pathname !== "/" ? "text-espresso" : "text-white"
            )}
          >
            Fredericksburg Brunch Co
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors hover:text-terracotta",
                  isScrolled || location.pathname !== "/" ? "text-espresso/80" : "text-white/90"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/menu"
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-wide transition-all",
                isScrolled || location.pathname !== "/"
                  ? "bg-terracotta text-white hover:bg-terracotta-dark"
                  : "bg-white text-espresso hover:bg-cream"
              )}
            >
              View Menu
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={isScrolled || location.pathname !== "/" ? "text-espresso" : "text-white"} />
            ) : (
              <Menu className={isScrolled || location.pathname !== "/" ? "text-espresso" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-cream shadow-lg border-t border-oat md:hidden">
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-espresso font-medium uppercase tracking-wide py-2 border-b border-oat/50"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/menu"
                className="mt-4 bg-terracotta text-white text-center py-3 rounded-full font-medium uppercase tracking-wide"
              >
                View Menu
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-espresso text-cream pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl mb-4">Fredericksburg Brunch Co</h3>
            <p className="text-cream/70 max-w-sm mb-6">
              Fresh flavors and warm hospitality in the heart of Texas. A hidden gem for elevated brunch.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-terracotta transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-4 text-terracotta">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-cream/70 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-terracotta">Visit Us</h4>
            <ul className="space-y-4 text-cream/70">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="shrink-0 text-terracotta" />
                <span>902 S Adams St,<br />Fredericksburg, TX 78624</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="shrink-0 text-terracotta" />
                <span>+1 830-383-1028</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-cream/10 text-center text-cream/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Fredericksburg Brunch Co. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
