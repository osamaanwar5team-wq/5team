import { useState } from "react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

const portfolioItems = [
  { id: 1, slug: "vip-corporate-event", title: "VIP Corporate Event", category: "Events", client: "DAMAC", img: project1 },
  { id: 2, slug: "luxury-pop-up", title: "Luxury Pop-up", category: "Retail", client: "Sephora", img: project2 },
  { id: 3, slug: "tech-expo-stage", title: "Tech Expo Stage", category: "Exhibition", client: "Etisalat", img: project3 },
  { id: 4, slug: "gala-dinner-setup", title: "Gala Dinner Setup", category: "Events", client: "Emirates NBD", img: project1 },
  { id: 5, slug: "product-launch-booth", title: "Product Launch Booth", category: "Retail", client: "Nakheel", img: project2 },
  { id: 6, slug: "immersive-light-tunnel", title: "Immersive Light Tunnel", category: "Fabrication", client: "Dubai Tourism", img: project3 },
];

const categories = ["All", "Exhibition", "Events", "Retail", "Fabrication"];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = activeFilter === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Our <span className="text-primary">Work.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            A curated selection of our finest fabrications and event productions.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-12">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                activeFilter === cat 
                  ? "bg-primary text-black" 
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Link key={item.id} href={`/projects/${item.slug}`}>
                <div className="group relative overflow-hidden rounded-sm cursor-pointer aspect-[4/3] bg-white/5 animate-in fade-in zoom-in duration-500 block">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                      Client: {item.client}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
