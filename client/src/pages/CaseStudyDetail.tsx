import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";

// Import the placeholder image
import caseStudyImg from "@/assets/images/case-study.png";

// Extend the case study data
const caseStudiesData = {
  "immersive-tech-pavilion": {
    title: "The Immersive Tech Pavilion",
    category: "Exhibition Design",
    client: "Global Tech Inc.",
    year: "2025",
    timeline: "4 Weeks",
    img: caseStudyImg,
    brief: "How we engineered a fully modular, dual-level exhibition stand featuring seamlessly integrated curved LED screens and custom wood joinery for a major global tech brand.",
    overview: "Global Tech Inc. approached us to design and build their flagship presence at the region's largest technology expo. The brief was ambitious: create a dual-level structure that felt open and inviting on the ground floor for public interaction, while providing highly secure, sound-isolated meeting rooms on the upper level for VIP client negotiations.",
    challenge: "The primary challenge was the exceptionally tight 4-week turnaround from final design approval to on-site delivery. Additionally, the design called for a massive 15-meter continuous curved LED video wall that needed to appear as if it was floating without visible structural supports.",
    solution: "Our in-house fabrication team immediately began pre-building the modular steel framework in our Ras Al Khor facility. We utilized advanced CNC routing to perfectly shape the custom wood joinery that would clad the structure and hide the LED screen rigging. By pre-fabricating 80% of the stand off-site, we reduced the on-site build time from the standard 7 days down to just 3 days.",
    results: [
      "Successfully delivered and handed over 24 hours ahead of schedule.",
      "Safely engineered a cantilevered second floor supporting up to 50 VIP guests.",
      "The seamless LED integration won 'Best Tech Integration' at the expo.",
      "Zero on-site safety incidents during the accelerated build process."
    ]
  }
};

export function CaseStudyDetail() {
  const [match, params] = useRoute("/case-studies/:slug");
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return null;

  const slug = params.slug as keyof typeof caseStudiesData;
  const caseStudy = caseStudiesData[slug];

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link href="/case-studies">
            <Button variant="outline">Return to Case Studies</Button>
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
          <Link href="/case-studies">
            <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Case Studies
            </span>
          </Link>
          
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full">{caseStudy.category}</span>
              <span className="text-white/40 text-sm">{caseStudy.year}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight mb-8">
              {caseStudy.title}
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/10">
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Client</span>
                <span className="font-medium text-lg">{caseStudy.client}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Timeline</span>
                <span className="font-medium text-lg">{caseStudy.timeline}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Category</span>
                <span className="font-medium text-lg">{caseStudy.category}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-1 font-bold">Year</span>
                <span className="font-medium text-lg">{caseStudy.year}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image Banner */}
      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="w-full h-[60vh] rounded-sm overflow-hidden relative">
            <img 
              src={caseStudy.img} 
              alt={caseStudy.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-sm pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Case Study Details */}
      <section className="py-16 pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-16">
              
              <div>
                <h3 className="text-3xl font-bold mb-6">The Overview</h3>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {caseStudy.overview}
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-6">The Challenge</h3>
                <div className="glass-card p-8 border-l-4 border-l-primary border-y border-y-white/5 border-r border-r-white/5 rounded-r-sm">
                  <p className="text-white/80 text-lg leading-relaxed font-light">
                    {caseStudy.challenge}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-6">Our Solution</h3>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {caseStudy.solution}
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-6">The Results</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {caseStudy.results.map((result, idx) => (
                    <div key={idx} className="flex items-start gap-4 glass-card p-6 border border-white/5 rounded-sm">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-white/80 leading-relaxed text-sm">{result}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 p-8 bg-primary text-black rounded-sm">
                <h3 className="text-2xl font-black tracking-tight mb-4">Have a complex build?</h3>
                <p className="text-black/80 font-medium mb-8 text-sm">
                  We specialize in tight timelines and challenging engineering requirements.
                </p>
                <Link href="/contact">
                  <Button className="w-full bg-black text-white hover:bg-black/80 font-bold h-14 rounded-none text-sm tracking-wider">
                    LET'S TALK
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
