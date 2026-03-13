import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";

// Using the same placeholder images used in Portfolio
import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

// Extend the portfolio items with more data for the detail page
const portfolioItemsData = {
  "vip-corporate-event": {
    title: "VIP Corporate Event",
    category: "Events",
    client: "DAMAC",
    img: project1,
    year: "2025",
    location: "Dubai, UAE",
    desc: "A luxurious VIP corporate gala designed for top executives and stakeholders. We transformed a standard ballroom into a moody, high-end environment using custom-built architectural elements, bespoke furniture, and dynamic lighting that aligned perfectly with the brand's premium identity.",
    challenge: "Creating an intimate, exclusive atmosphere in a massive open space while adhering to strict brand guidelines and a tight 24-hour setup window.",
    solution: "We designed and fabricated modular, glowing architectural 'fins' that acted as room dividers, visually shrinking the space while adding a striking modern aesthetic. Custom dark wood tables and warm ambient lighting completed the transformation."
  },
  "luxury-pop-up": {
    title: "Luxury Pop-up",
    category: "Retail",
    client: "Sephora",
    img: project2,
    year: "2024",
    location: "Dubai Mall",
    desc: "A high-visibility, temporary retail installation designed to launch a new luxury fragrance line. The pop-up featured premium wood finishes, seamless edge-lit shelving, and an interactive digital display center.",
    challenge: "Building a structure that looks permanent and premium but can be quickly assembled and disassembled without damaging the mall's high-traffic floor.",
    solution: "We utilized a raised, self-supporting platform and pre-fabricated all structural components in our workshop to ensure a flawless, zero-impact installation on site."
  },
  "tech-expo-stage": {
    title: "Tech Expo Stage",
    category: "Exhibition",
    client: "Etisalat",
    img: project3,
    year: "2024",
    location: "DWTC",
    desc: "A massive, futuristic main stage design for a major technology exhibition. The setup integrated sweeping curved LED screens, custom staging, and dramatic AV solutions to command attention across the hall.",
    challenge: "Integrating extremely heavy, delicate LED panels into a custom curved shape safely, while hiding all structural rigging and cabling from the audience.",
    solution: "Our engineering team designed a custom steel truss skeleton that perfectly matched the required curve, wrapping it in sleek, matte black fabricated panels to create a seamless floating screen effect."
  },
  "gala-dinner-setup": {
    title: "Gala Dinner Setup",
    category: "Events",
    client: "Emirates NBD",
    img: project1,
    year: "2024",
    location: "Dubai, UAE",
    desc: "An elegant, large-scale dinner setup featuring custom staging, thematic centerpieces, and a cohesive lighting design that adapted throughout the evening's program.",
    challenge: "Designing table settings and stage elements that felt luxurious without obstructing the sightlines of the 500+ guests.",
    solution: "We opted for low-profile, illuminated acrylic centerpieces and elevated the main stage significantly, using tiered seating where necessary to ensure every guest had a perfect view."
  },
  "product-launch-booth": {
    title: "Product Launch Booth",
    category: "Retail",
    client: "Nakheel",
    img: project2,
    year: "2025",
    location: "Abu Dhabi",
    desc: "A bespoke booth designed specifically for a high-profile real estate launch. The booth featured an interactive architectural model display and private VIP consultation areas.",
    challenge: "Creating distinct public and private zones within a relatively small 10x10m footprint.",
    solution: "We used frosted, glowing glass-style partitions to create private consultation rooms that allowed light to pass through, keeping the booth feeling open and inviting."
  },
  "immersive-light-tunnel": {
    title: "Immersive Light Tunnel",
    category: "Fabrication",
    client: "Dubai Tourism",
    img: project3,
    year: "2023",
    location: "City Walk",
    desc: "A public art and branding installation featuring a 20-meter long tunnel constructed of synchronized LED battens and reflective mirrored surfaces.",
    challenge: "Ensuring the structure was robust enough for public interaction and outdoor weather conditions while maintaining a delicate, high-tech appearance.",
    solution: "We fabricated the structural ribs from reinforced aluminum, powder-coated in matte black, and used impact-resistant poly-carbonate to protect the custom-programmed LED arrays."
  }
};

export function ProjectDetail() {
  const [match, params] = useRoute("/projects/:slug");
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return null;

  const slug = params.slug as keyof typeof portfolioItemsData;
  const project = portfolioItemsData[slug];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button variant="outline">Return to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      
      {/* Header Info */}
      <section className="py-12">
        <div className="container mx-auto px-6 md:px-12">
          <Link href="/projects">
            <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Work
            </span>
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <span className="px-3 py-1 bg-white/5 text-white/70 text-xs font-bold rounded-full mb-6 inline-block uppercase tracking-wider border border-white/10">
                {project.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                {project.title}
              </h1>
            </div>
            
            <div className="flex flex-wrap gap-8 lg:justify-end pb-2">
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Client</span>
                <span className="font-medium text-lg">{project.client}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Location</span>
                <span className="font-medium text-lg">{project.location}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Year</span>
                <span className="font-medium text-lg">{project.year}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image Banner */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="aspect-video w-full rounded-sm overflow-hidden relative group">
            <img 
              src={project.img} 
              alt={project.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            {/* Dark vignette for better blending */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-sm pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <div className="space-y-12">
            
            <div>
              <h3 className="text-2xl font-bold mb-4">Project Overview</h3>
              <p className="text-white/70 text-lg leading-relaxed font-light">
                {project.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div className="glass-card p-8 border border-white/5 rounded-sm">
                <h4 className="text-primary font-bold mb-4 tracking-wider uppercase text-sm">The Challenge</h4>
                <p className="text-white/70 leading-relaxed font-light text-sm">
                  {project.challenge}
                </p>
              </div>
              
              <div className="glass-card p-8 border border-white/5 rounded-sm">
                <h4 className="text-primary font-bold mb-4 tracking-wider uppercase text-sm">Our Solution</h4>
                <p className="text-white/70 leading-relaxed font-light text-sm">
                  {project.solution}
                </p>
              </div>
            </div>

          </div>

          <div className="mt-24 text-center border-t border-white/10 pt-16">
            <h3 className="text-2xl font-bold mb-6">Need a similar solution?</h3>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-black hover:bg-white font-bold h-14 px-8 rounded-none">
                DISCUSS YOUR PROJECT
              </Button>
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
