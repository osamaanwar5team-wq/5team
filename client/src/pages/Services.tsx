import { Button } from "@/components/ui/button";
import { Hammer, MonitorPlay, Brush, Box, Map, PenTool, LayoutTemplate, Truck } from "lucide-react";
import { Link } from "wouter";

// Import service images
import exhibitionImg from "@/assets/images/service-exhibition.png";
import eventsImg from "@/assets/images/service-events.png";
import retailImg from "@/assets/images/service-retail.png";
import avImg from "@/assets/images/service-av.png";
import woodImg from "@/assets/images/service-wood.png";
import artImg from "@/assets/images/service-art.png";
import signageImg from "@/assets/images/service-signage.png";
import logisticsImg from "@/assets/images/service-logistics.png";

const allServices = [
  { slug: "exhibition-stands", icon: LayoutTemplate, title: "Exhibition Stands", desc: "Custom designed and fabricated stands that maximize brand visibility at major trade shows.", tags: ["Custom Design", "Modular", "Double Decker"], img: exhibitionImg },
  { slug: "event-production", icon: Box, title: "Event Production", desc: "Comprehensive staging, seating, and thematic environments for corporate and VIP events.", tags: ["Staging", "Theming", "Rigging"], img: eventsImg },
  { slug: "retail-displays", icon: Map, title: "Retail Displays", desc: "High-end pop-ups, kiosks, and permanent retail fixtures that drive foot traffic and sales.", tags: ["Kiosks", "Pop-ups", "Product Displays"], img: retailImg },
  { slug: "av-solutions", icon: MonitorPlay, title: "AV Solutions", desc: "State-of-the-art audio, video, and lighting integration to create immersive experiences.", tags: ["LED Screens", "Lighting Design", "Sound Systems"], img: avImg },
  { slug: "wood-works", icon: Hammer, title: "Wood Works", desc: "Precision carpentry and joinery for custom furniture, paneling, and structural elements.", tags: ["Custom Furniture", "Joinery", "CNC Routing"], img: woodImg },
  { slug: "artistic-fabrication", icon: Brush, title: "Artistic Fabrication", desc: "Unique sculptural elements, prop making, and specialized painting for thematic setups.", tags: ["Styrofoam", "Fiberglass", "Sculptures"], img: artImg },
  { slug: "signage-branding", icon: PenTool, title: "Signage & Branding", desc: "Acrylic signboards, 3D lettering, and illuminated branding elements.", tags: ["3D Letters", "Neon Signs", "Wayfinding"], img: signageImg },
  { slug: "logistics-install", icon: Truck, title: "Logistics & Install", desc: "End-to-end transport, handling, and on-site execution ensuring safe delivery.", tags: ["Transport", "Setup", "Dismantling"], img: logisticsImg }
];

export function Services() {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 relative overflow-hidden bg-black border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block animate-in fade-in">Capabilities</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4">
            Comprehensive <br/><span className="text-primary">Fabrication Solutions.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8">
            From concept to execution, our integrated facility allows us to control quality and timelines across every aspect of your project.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allServices.map((service, idx) => (
              <Link key={idx} href={`/services/${service.slug}`}>
                <div className="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] block h-full w-full">
                  <img 
                    src={service.img} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center shrink-0 transform scale-90 group-hover:scale-100 transition-all duration-300">
                        <service.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
                        <p className="text-white/70 text-sm leading-relaxed mb-4 max-w-sm">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      {service.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium px-3 py-1 bg-white/10 rounded-full text-white/80 border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 bg-primary text-black text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Need a custom solution?</h2>
          <p className="text-black/80 font-medium mb-10 max-w-xl mx-auto">
            Our specialized team can fabricate almost anything. Let us know what you're looking to build.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-black text-white hover:bg-black/80 font-bold h-14 px-8 rounded-none">
              REQUEST A QUOTE
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
