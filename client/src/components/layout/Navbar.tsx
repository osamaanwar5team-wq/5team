import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Careers", path: "/careers" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex flex-col items-start cursor-pointer">
            <span className="text-2xl font-black tracking-tighter text-white leading-none">
              5<span className="text-primary">TEAM</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium mt-1">
              Fabrication & Events
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <span
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  location === link.path ? "text-primary" : "text-white/70"
                }`}
              >
                {link.name}
              </span>
            </Link>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 mr-2 text-white/70">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">+971 4 346 9241</span>
          </div>
          
          <Link href="/contact">
            <Button className="hidden md:inline-flex bg-primary text-black hover:bg-primary/90 font-bold rounded-none px-6">
              REQUEST A QUOTE
            </Button>
          </Link>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-white/5 py-4 px-6 flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <span
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg font-medium transition-colors hover:text-primary cursor-pointer block py-2 border-b border-white/5 ${
                  location === link.path ? "text-primary" : "text-white/70"
                }`}
              >
                {link.name}
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <Button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full bg-primary text-black hover:bg-primary/90 font-bold rounded-none mt-4"
            >
              REQUEST A QUOTE
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
