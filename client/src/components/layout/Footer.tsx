import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Linkedin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col items-start">
              <span className="text-3xl font-black tracking-tighter text-white leading-none">
                5<span className="text-primary">TEAM</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Premium fabrication, event production, and exhibition solutions in Dubai. Where every detail matters, and perfection is our standard.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Portfolio', path: '/projects' },
                { name: 'Case Studies', path: '/case-studies' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.path}>
                    <span className="text-white/50 hover:text-primary transition-colors cursor-pointer text-sm font-medium block">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Core Services</h4>
            <ul className="space-y-4">
              {['Exhibition Stands', 'Event Production', 'Retail Displays', 'AV Solutions', 'Custom Furniture', 'Interior Fitout'].map((item) => (
                <li key={item}>
                  <Link href="/services">
                    <span className="text-white/50 hover:text-primary transition-colors cursor-pointer text-sm font-medium block">
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="text-white/50 text-sm leading-relaxed">
                  Warehouse 7<br />
                  Ras Al Khor Industrial Area 2<br />
                  Dubai UAE
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <span className="text-white/50 text-sm hover:text-white transition-colors">+971 4 346 9241</span>
                  <span className="text-white/50 text-sm hover:text-white transition-colors">+971 54 709 8142</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-white/50 text-sm hover:text-white transition-colors">info@5team.me</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-medium">
            © {new Date().getFullYear()} 5 Team. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy"><span className="text-white/30 hover:text-white text-xs cursor-pointer">Privacy Policy</span></Link>
            <Link href="/terms"><span className="text-white/30 hover:text-white text-xs cursor-pointer">Terms of Service</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
