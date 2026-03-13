import { Button } from "@/components/ui/button";
import { ArrowRight, Settings, Layout, MonitorPlay, Hammer, Brush, Home as HomeIcon } from "lucide-react";
import { Link, useLocation } from "wouter";
import heroBg from "@/assets/images/hero-bg.png";
import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

// Import client logos
import client1 from "@/assets/images/client-1.png";
import client2 from "@/assets/images/client-2.png";
import client3 from "@/assets/images/client-3.png";
import client4 from "@/assets/images/client-4.png";
import client5 from "@/assets/images/client-5.png";

// Import service images
import exhibitionImg from "@/assets/images/service-exhibition.png";
import eventsImg from "@/assets/images/service-events.png";
import retailImg from "@/assets/images/service-retail.png";
import avImg from "@/assets/images/service-av.png";
import woodImg from "@/assets/images/service-wood.png";
import artImg from "@/assets/images/service-art.png";

const services = [
  { icon: Layout, title: "Exhibition", desc: "Custom stands that command attention", img: exhibitionImg },
  { icon: Settings, title: "Events", desc: "End-to-end production solutions", img: eventsImg },
  { icon: HomeIcon, title: "Retail Displays", desc: "Engaging pop-ups & kiosks", img: retailImg },
  { icon: MonitorPlay, title: "AV Solutions", desc: "Immersive tech & lighting", img: avImg },
  { icon: Hammer, title: "Wood Works", desc: "Precision carpentry & joinery", img: woodImg },
  { icon: Brush, title: "Artistic Fabrication", desc: "Unique structural designs", img: artImg }
];

const projects = [
  { slug: "vip-corporate-event", img: project1, title: "VIP Corporate Event", client: "DAMAC", category: "Events" },
  { slug: "luxury-pop-up", img: project2, title: "Luxury Pop-up", client: "Sephora", category: "Retail" },
  { slug: "tech-expo-stage", img: project3, title: "Tech Expo Stage", client: "Etisalat", category: "AV Solutions" },
];

export function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-in fade-in zoom-in duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm mb-8 animate-in slide-in-from-bottom-4 duration-700 delay-100">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium tracking-widest text-white/80 uppercase">Dubai's Premier Fabrication Hub</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tighter mb-6 animate-in slide-in-from-bottom-8 duration-700 delay-200">
              WHERE <span className="font-black text-left text-[#ffcc00]">EVERY DETAIL</span><br/> MATTERS
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 font-light mb-10 max-w-2xl leading-relaxed animate-in slide-in-from-bottom-8 duration-700 delay-300">
              And perfection is our standard. We deliver high-quality fabrication, event production, and exhibition solutions that elevate your brand.
            </p>
            
            <div className="flex flex-wrap items-center gap-6 animate-in slide-in-from-bottom-8 duration-700 delay-500">
              <Link href="/projects">
                <Button size="lg" className="bg-primary text-black hover:bg-white font-bold h-14 px-8 rounded-none text-base transition-colors duration-300">
                  VIEW PORTFOLIO
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-none text-base border-white/20 text-white hover:bg-white/5 hover:border-white transition-all duration-300">
                  CONTACT US
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] tracking-[0.3em] uppercase rotate-90 mb-6">Scroll</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Crafting <span className="text-primary">Experiences</span><br/> Beyond Expectations
              </h2>
              <p className="text-white/60 leading-relaxed mb-8 text-lg font-light">
                5 Team is a premium fabrication and event production company serving clients across Dubai and the UAE. We specialize in transforming bold concepts into breathtaking realities, offering full-service solutions from initial design through meticulous fabrication to flawless installation.
              </p>
              <Link href="/about">
                <Button variant="link" className="text-primary p-0 h-auto font-bold text-lg hover:no-underline group">
                  LEARN MORE ABOUT US
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-8 rounded-2xl flex flex-col gap-4">
                <span className="text-5xl font-black text-white">10+</span>
                <span className="text-sm text-white/50 uppercase tracking-widest font-medium">Years Experience</span>
              </div>
              <div className="glass-card p-8 rounded-2xl flex flex-col gap-4 mt-8">
                <span className="text-5xl font-black text-primary">500+</span>
                <span className="text-sm text-white/50 uppercase tracking-widest font-medium">Projects Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Comprehensive<br/>Fabrication Solutions</h2>
            </div>
            <Link href="/services">
              <Button variant="outline" className="border-white/10 hover:bg-white/5 rounded-none shrink-0">
                VIEW ALL SERVICES
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <Link key={idx} href="/services">
                <div className="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] block h-full w-full">
                  <img 
                    src={service.img} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center mb-4 transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-75">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">{service.desc}</p>
                    <div className="w-8 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-primary transition-all duration-500 delay-150"></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Featured Works</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Our Latest Projects</h2>
            <p className="text-white/50 max-w-2xl mx-auto">Trusted by major brands to deliver exceptional spaces and experiences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <Link key={idx} href={`/projects/${project.slug}`}>
                <div className="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/5] block h-full w-full">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2">{project.category}</span>
                    <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-white/70 text-sm font-medium">Client: {project.client}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/projects">
              <Button size="lg" className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-black font-bold h-14 px-10 rounded-none transition-all duration-300">
                EXPLORE FULL PORTFOLIO
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clients Marquee Section */}
      <section className="py-24 bg-black border-t border-white/5 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center mb-16">
          <span className="text-white/40 text-sm font-bold tracking-widest uppercase">Trusted By Industry Leaders</span>
        </div>
        
        <div className="relative w-full flex overflow-hidden">
          {/* Gradient masks for smooth fade edges */}
          <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
          
          <div className="animate-marquee flex items-center shrink-0">
            {/* Group repeated twice to allow seamless scrolling to 50% */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-16 md:gap-32 px-8 md:px-16 shrink-0">
                {[
                  { img: client1, name: "Client 1" },
                  { img: client2, name: "Client 2" },
                  { img: client3, name: "Client 3" },
                  { img: client4, name: "Client 4" },
                  { img: client5, name: "Client 5" },
                  { img: client1, name: "Client 6" },
                  { img: client2, name: "Client 7" },
                  { img: client3, name: "Client 8" }
                ].map((client, idx) => (
                  <div key={idx} className="h-16 md:h-20 w-auto opacity-30 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-300">
                    <img 
                      src={client.img} 
                      alt={client.name} 
                      className="h-full w-auto object-contain brightness-0 invert" 
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <img src={heroBg} alt="Background" className="w-full h-full object-cover mix-blend-overlay opacity-30" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-black tracking-tight mb-8">
            READY TO BUILD<br/>SOMETHING EXTRAORDINARY?
          </h2>
          <p className="text-black/80 font-medium text-xl max-w-2xl mx-auto mb-10">
            Let's collaborate to bring your vision to life with precision and style.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-black text-white hover:bg-black/80 font-bold h-16 px-12 rounded-none text-lg">
              START YOUR PROJECT
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
