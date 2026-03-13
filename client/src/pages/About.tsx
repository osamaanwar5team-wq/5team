import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import teamImg from "@/assets/images/about-team.png";

export function About() {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 relative overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block animate-in fade-in slide-in-from-bottom-4">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-6">
              Precision in <span className="text-primary">Every Detail.</span>
            </h1>
            <p className="text-xl text-white/60 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8">
              Since our inception, 5 Team has been redefining the standards of event production and fabrication in Dubai. We blend creativity with engineering precision.
            </p>
          </div>
        </div>
      </section>

      {/* Intro & Image */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-sm transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500"></div>
              <img 
                src={teamImg} 
                alt="Our Team" 
                className="relative z-10 w-full h-auto object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Architects of <br />Unforgettable Spaces
              </h2>
              <div className="space-y-6 text-white/60 leading-relaxed font-light text-lg">
                <p>
                  At 5 Team, we believe that environments speak louder than words. Whether it's a massive exhibition stand that draws thousands or a bespoke retail pop-up designed to capture attention, our team handles it all under one roof.
                </p>
                <p>
                  Operating out of our state-of-the-art facility in Ras Al Khor, our multidisciplinary team of designers, engineers, carpenters, and technicians collaborate to bring the most ambitious visions to life.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="glass-card p-6 rounded-lg border border-white/5">
                  <h4 className="text-primary font-bold text-xl mb-2">Our Mission</h4>
                  <p className="text-white/50 text-sm">To deliver uncompromising quality and innovative fabrication solutions that elevate brands.</p>
                </div>
                <div className="glass-card p-6 rounded-lg border border-white/5">
                  <h4 className="text-primary font-bold text-xl mb-2">Our Vision</h4>
                  <p className="text-white/50 text-sm">To be the Middle East's most trusted partner for premium spatial experiences.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Our Process</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">How We Build</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Concept & Design", desc: "Collaborating to understand your vision and creating detailed 3D renderings." },
              { num: "02", title: "Engineering", desc: "Translating designs into precise technical blueprints ready for production." },
              { num: "03", title: "Fabrication", desc: "Building components using premium materials in our specialized workshops." },
              { num: "04", title: "Installation", desc: "Flawless on-site assembly and execution by our expert technical team." }
            ].map((step, idx) => (
              <div key={idx} className="relative p-8 glass-card rounded-xl group hover:border-primary/50 transition-colors">
                <span className="text-6xl font-black text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-4">{step.num}</span>
                <h3 className="text-xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="text-white/50 text-sm relative z-10 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to work with our team?</h2>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-black hover:bg-white font-bold h-14 px-8 rounded-none">
              START A CONVERSATION
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
