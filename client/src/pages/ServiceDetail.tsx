import { ArrowRight, Settings, Layout, MonitorPlay, Hammer, Brush, Home as HomeIcon } from "lucide-react";
import { Link } from "wouter";
import exhibitionImg from "@/assets/images/service-exhibition.png";
import eventsImg from "@/assets/images/service-events.png";
import retailImg from "@/assets/images/service-retail.png";
import avImg from "@/assets/images/service-av.png";
import woodImg from "@/assets/images/service-wood.png";
import artImg from "@/assets/images/service-art.png";

const allServices = [
  { icon: Layout, title: "Exhibition Stands", desc: "Custom designed and fabricated stands that maximize brand visibility at major trade shows.", tags: ["Custom Design", "Modular", "Double Decker"], img: exhibitionImg, slug: "exhibition-stands" },
  { icon: Settings, title: "Event Production", desc: "Comprehensive staging, seating, and thematic environments for corporate and VIP events.", tags: ["Staging", "Theming", "Rigging"], img: eventsImg, slug: "event-production" },
  { icon: HomeIcon, title: "Retail Displays", desc: "High-end pop-ups, kiosks, and permanent retail fixtures that drive foot traffic and sales.", tags: ["Kiosks", "Pop-ups", "Product Displays"], img: retailImg, slug: "retail-displays" },
  { icon: MonitorPlay, title: "AV Solutions", desc: "State-of-the-art audio, video, and lighting integration to create immersive experiences.", tags: ["LED Screens", "Lighting Design", "Sound Systems"], img: avImg, slug: "av-solutions" },
  { icon: Hammer, title: "Wood Works", desc: "Precision carpentry and joinery for custom furniture, paneling, and structural elements.", tags: ["Custom Furniture", "Joinery", "CNC Routing"], img: woodImg, slug: "wood-works" },
  { icon: Brush, title: "Artistic Fabrication", desc: "Unique sculptural elements, prop making, and specialized painting for thematic setups.", tags: ["Styrofoam", "Fiberglass", "Sculptures"], img: artImg, slug: "artistic-fabrication" },
];

export function ServiceDetail({ params }: { params: { id: string } }) {
  const service = allServices.find(s => s.slug === params.id) || allServices[0]; // fallback to first for mockup

  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.img} 
            alt={service.title} 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Link href="/services">
            <div className="inline-flex items-center text-primary font-bold text-sm tracking-widest uppercase hover:text-white transition-colors cursor-pointer mb-6">
               <ArrowRight className="mr-2 w-4 h-4 rotate-180" /> Back to Services
            </div>
          </Link>
          <div className="w-16 h-16 bg-primary text-black rounded-xl flex items-center justify-center mb-6">
            <service.icon className="w-8 h-8" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            {service.title}.
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl leading-relaxed">
            {service.desc}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Overview</h2>
                <p className="text-white/60 text-lg font-light leading-relaxed">
                  Our specialized team delivers end-to-end solutions for {service.title.toLowerCase()}. We understand that every detail matters, combining premium materials with expert craftsmanship to create environments that perfectly reflect your brand identity and functional requirements.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">What We Do</h3>
                <ul className="space-y-4 text-white/60">
                  <li className="flex items-start gap-4">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                    <span>Comprehensive consultation and space planning</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                    <span>Custom 3D design and technical detailing</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                    <span>In-house manufacturing using state-of-the-art machinery</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                    <span>Professional logistics, installation, and dismantling</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="glass-card p-8 rounded-lg h-fit border border-white/5">
              <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Service Capabilities</h3>
              <div className="flex flex-col gap-4">
                {service.tags.map(tag => (
                  <div key={tag} className="flex items-center justify-between">
                    <span className="text-white/70 font-medium">{tag}</span>
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
