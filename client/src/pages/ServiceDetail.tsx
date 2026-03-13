import { Button } from "@/components/ui/button";
import { ArrowRight, LayoutTemplate, Box, Map, MonitorPlay, Hammer, Brush, PenTool, Truck, CheckCircle2 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";

// Import service images
import exhibitionImg from "@/assets/images/service-exhibition.png";
import eventsImg from "@/assets/images/service-events.png";
import retailImg from "@/assets/images/service-retail.png";
import avImg from "@/assets/images/service-av.png";
import woodImg from "@/assets/images/service-wood.png";
import artImg from "@/assets/images/service-art.png";
import signageImg from "@/assets/images/service-signage.png";
import logisticsImg from "@/assets/images/service-logistics.png";

const allServicesData = {
  "exhibition-stands": {
    icon: LayoutTemplate,
    title: "Exhibition Stands",
    subtitle: "Custom stands that command attention",
    desc: "We design and fabricate custom exhibition stands that maximize brand visibility at major trade shows. Our modular and bespoke solutions are built to impress and engage your audience.",
    img: exhibitionImg,
    features: [
      "Custom 3D Design & Rendering",
      "Modular & Double Decker Structures",
      "Premium Material Selection",
      "Interactive Elements Integration",
      "On-site Assembly & Dismantling"
    ],
    projects: ["Tech Expo 2025", "Global Auto Show", "Beauty World Dubai"]
  },
  "event-production": {
    icon: Box,
    title: "Event Production",
    subtitle: "End-to-end production solutions",
    desc: "Comprehensive staging, seating, and thematic environments for corporate and VIP events. We handle everything from the structural build to the final aesthetic touches.",
    img: eventsImg,
    features: [
      "Custom Stage Fabrication",
      "Thematic Environment Design",
      "VIP Seating & Lounges",
      "Structural Rigging",
      "Event Flow Optimization"
    ],
    projects: ["DAMAC Gala Dinner", "Emirates NBD Award Night"]
  },
  "retail-displays": {
    icon: Map,
    title: "Retail Displays",
    subtitle: "Engaging pop-ups & kiosks",
    desc: "High-end pop-ups, kiosks, and permanent retail fixtures that drive foot traffic and sales. We blend premium materials with functional design for the retail space.",
    img: retailImg,
    features: [
      "Luxury Pop-up Shops",
      "Custom POS Displays",
      "Mall Activation Kiosks",
      "Interactive Product Displays",
      "Permanent Store Fit-outs"
    ],
    projects: ["Sephora Pop-up", "Nakheel Mall Activation"]
  },
  "av-solutions": {
    icon: MonitorPlay,
    title: "AV Solutions",
    subtitle: "Immersive tech & lighting",
    desc: "State-of-the-art audio, video, and lighting integration to create immersive experiences. We seamlessly build technology into our fabricated structures.",
    img: avImg,
    features: [
      "LED Screen Integration",
      "Custom Lighting Design",
      "Interactive Projection Mapping",
      "Professional Sound Systems",
      "Technical Support Staff"
    ],
    projects: ["Etisalat Tech Stage", "Dubai Tourism Light Tunnel"]
  },
  "wood-works": {
    icon: Hammer,
    title: "Wood Works",
    subtitle: "Precision carpentry & joinery",
    desc: "Precision carpentry and joinery for custom furniture, paneling, and structural elements. Our dedicated workshop crafts high-quality wooden components.",
    img: woodImg,
    features: [
      "Bespoke Furniture Fabrication",
      "Architectural Joinery",
      "CNC Routing & Cutting",
      "Veneer & Laminate Finishing",
      "Custom Exhibition Flooring"
    ],
    projects: ["Luxury Hotel Lobby", "Corporate Headquarters Fitout"]
  },
  "artistic-fabrication": {
    icon: Brush,
    title: "Artistic Fabrication",
    subtitle: "Unique structural designs",
    desc: "Unique sculptural elements, prop making, and specialized painting for thematic setups. If you can imagine it, our artisans can sculpt and build it.",
    img: artImg,
    features: [
      "Large Scale 3D Sculptures",
      "Styrofoam & Fiberglass Carving",
      "Thematic Prop Creation",
      "Specialized Scenic Painting",
      "Kinetic/Moving Elements"
    ],
    projects: ["Theme Park Entrance", "Festival Centerpiece"]
  },
  "signage-branding": {
    icon: PenTool,
    title: "Signage & Branding",
    subtitle: "Illuminated branding elements",
    desc: "Acrylic signboards, 3D lettering, and illuminated branding elements. We ensure your brand identity shines through with precision-cut signage.",
    img: signageImg,
    features: [
      "3D Illuminated Lettering",
      "Custom Neon & LED Signs",
      "Acrylic Fabrication",
      "Wayfinding Systems",
      "Large Format Print Integration"
    ],
    projects: ["Corporate Office Branding", "Mall Directory Systems"]
  },
  "logistics-install": {
    icon: Truck,
    title: "Logistics & Install",
    subtitle: "End-to-end transport & setup",
    desc: "End-to-end transport, handling, and on-site execution ensuring safe delivery. Our fleet and setup crews ensure your project is delivered on time, every time.",
    img: logisticsImg,
    features: [
      "Secure Transport Fleet",
      "Heavy Lifting & Handling",
      "Expert Installation Crews",
      "Post-Event Dismantling",
      "Warehousing & Storage"
    ],
    projects: ["Multi-city Roadshow", "International Trade Fair Logistics"]
  }
};

export function ServiceDetail() {
  const [match, params] = useRoute("/services/:slug");
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return null;

  const slug = params.slug as keyof typeof allServicesData;
  const service = allServicesData[slug];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services">
            <Button variant="outline">Return to Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-background">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.img} 
            alt={service.title} 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <Link href="/services">
              <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-6 hover:text-white transition-colors cursor-pointer">
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Back to Services
              </span>
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary text-black rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
                {service.title}.
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-white/60 font-light mt-6 leading-relaxed max-w-2xl">
              {service.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Details */}
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Overview</h2>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {service.desc}
                </p>
                <p className="text-white/70 text-lg leading-relaxed font-light mt-4">
                  At 5 Team, we utilize our extensive in-house capabilities to ensure that every aspect of your project is controlled for quality, budget, and timeline. Our dedicated specialists work closely with you from the initial concept through to the final execution.
                </p>
              </div>

              <div className="glass-card p-8 rounded-lg border border-white/5">
                <h3 className="text-2xl font-bold mb-6">Key Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-8 bg-primary text-black rounded-lg">
                <h3 className="text-2xl font-black tracking-tight mb-4">Start Your Project</h3>
                <p className="text-black/80 font-medium mb-6 text-sm">
                  Ready to discuss your {service.title.toLowerCase()} needs? Our team is standing by.
                </p>
                <Link href="/contact">
                  <Button className="w-full bg-black text-white hover:bg-black/80 font-bold h-12 rounded-none">
                    GET A QUOTE
                  </Button>
                </Link>
              </div>

              <div className="glass-card p-8 rounded-lg border border-white/5">
                <h3 className="text-lg font-bold mb-4">Notable Projects</h3>
                <ul className="space-y-4">
                  {service.projects.map((proj, idx) => (
                    <li key={idx} className="flex items-center gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <div className="w-2 h-2 rounded-full bg-primary/50"></div>
                      <span className="text-white/70 text-sm">{proj}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/projects">
                  <Button variant="link" className="text-primary p-0 h-auto font-bold text-sm hover:no-underline group mt-6">
                    VIEW PORTFOLIO
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
