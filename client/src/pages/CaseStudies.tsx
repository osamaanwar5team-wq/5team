import caseStudyImg from "@/assets/images/case-study-1.png";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function CaseStudies() {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Deep Dives</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Case <span className="text-primary">Studies.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            Explore the technical challenges and creative solutions behind our most complex projects.
          </p>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <Link href="/case-studies/immersive-tech-pavilion">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10 rounded-sm overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors block">
              <div className="aspect-square lg:aspect-auto relative overflow-hidden">
                <img 
                  src={caseStudyImg} 
                  alt="Case Study Featured" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-12 md:p-16 flex flex-col justify-center bg-black">
                <div className="mb-6 flex items-center gap-4">
                  <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full">Exhibition Design</span>
                  <span className="text-white/40 text-sm">2025</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 group-hover:text-primary transition-colors">
                  The Immersive Tech Pavilion
                </h2>
                <p className="text-white/60 leading-relaxed mb-8 font-light text-lg">
                  How we engineered a fully modular, dual-level exhibition stand featuring seamlessly integrated curved LED screens and custom wood joinery for a major global tech brand.
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-10 border-t border-white/10 pt-8">
                  <div>
                    <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Client</span>
                    <span className="font-bold text-white">Global Tech Inc.</span>
                  </div>
                  <div>
                    <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Timeline</span>
                    <span className="font-bold text-white">4 Weeks</span>
                  </div>
                </div>

                <div className="inline-flex items-center text-primary font-bold text-sm tracking-widest uppercase hover:text-white transition-colors cursor-pointer">
                  Read Full Study <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>
      
      {/* Other case studies would go here */}
      <div className="pb-32 text-center text-white/50">
        <p>More case studies coming soon.</p>
      </div>
    </div>
  );
}
