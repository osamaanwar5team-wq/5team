import { Calendar, User, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";

export function BlogPost({ params }: { params: { slug: string } }) {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 text-center border-b border-white/5 bg-black">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex items-center justify-center gap-4 text-xs font-bold tracking-widest uppercase mb-8">
            <span className="text-primary">Exhibition Design</span>
            <span className="w-1 h-1 bg-white/20 rounded-full"></span>
            <span className="text-white/40">Oct 12, 2025</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-tight">
            The Future of Sustainable Exhibition Stands
          </h1>
          <div className="flex justify-center items-center gap-3 text-white/50 text-sm font-medium">
            <User className="w-4 h-4" />
            <span>By Design Team</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <img 
            src={project1} 
            alt="Blog Cover" 
            className="w-full aspect-video object-cover rounded-sm mb-16"
          />
          
          <div className="prose prose-invert prose-lg max-w-none text-white/70">
            <p className="lead text-2xl text-white font-light mb-8">
              As the events industry continues to grow, the demand for eco-friendly materials and modular designs that reduce waste without compromising on premium aesthetics has never been higher.
            </p>
            
            <p>
              When planning a major corporate exhibition, structural integrity and visual impact are usually the top priorities. However, sustainability is rapidly becoming a non-negotiable requirement for global brands exhibiting in Dubai and beyond.
            </p>

            <h3 className="text-2xl font-bold text-white mt-12 mb-6">The Shift to Modular Frameworks</h3>
            <p>
              Traditional "build-and-burn" stands are being replaced by intelligent modular systems. These structures utilize lightweight, durable aluminum frames that can be reconfigured for different floor spaces across multiple events. By wrapping these frames in custom tension fabrics or reusable rigid panels, we achieve a bespoke look while minimizing material waste by up to 70%.
            </p>

            <h3 className="text-2xl font-bold text-white mt-12 mb-6">Material Innovation</h3>
            <p>
              Our fabrication facility is increasingly working with sustainable alternatives:
            </p>
            <ul>
              <li>FSC-certified timber for structural joinery</li>
              <li>Recycled acrylics and specialized eco-boards for retail displays</li>
              <li>Low-VOC paints and water-based finishes</li>
              <li>Energy-efficient LED lighting matrices</li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-12 mb-6">Looking Ahead</h3>
            <p>
              The transition to greener event production doesn't mean sacrificing luxury. It challenges us as fabricators to engineer smarter, more elegant solutions that perform brilliantly on the showroom floor and tread lightly on the environment.
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10">
            <Link href="/blog">
              <div className="inline-flex items-center text-primary font-bold text-sm tracking-widest uppercase hover:text-white transition-colors cursor-pointer">
                <ArrowLeft className="mr-2 w-4 h-4" /> Back to Blog
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
