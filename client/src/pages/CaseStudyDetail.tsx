import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";

// Import images
import caseStudyImg from "@/assets/images/case-study-1.png";

const caseStudiesData = {
  "immersive-tech-pavilion": {
    title: "The Immersive Tech Pavilion",
    category: "Exhibition Design",
    client: "Global Tech Inc.",
    timeline: "4 Weeks",
    year: "2025",
    img: caseStudyImg,
    overview: "How we engineered a fully modular, dual-level exhibition stand featuring seamlessly integrated curved LED screens and custom wood joinery for a major global tech brand.",
    challenge: "The client needed a double-decker structure built in a record 4-week timeline. It had to support 5 tons of LED screens while maintaining a minimalist, floating aesthetic. Additionally, the stand had to be 100% reusable for three different global locations over the next year.",
    solution: "We engineered a modular steel framework disguised by seamless, matte-finished wood paneling. The curved LEDs were custom-mounted on custom-fabricated brackets that allowed for micro-adjustments. By pre-fabricating 80% of the structure in our Dubai workshop, we reduced on-site installation time by 40%.",
    results: [
      "100% modular and reusable for future events",
      "5 tons of AV equipment safely integrated",
      "Delivered exactly on the 4-week deadline",
      "Awarded 'Best Tech Stand' at the expo"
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
  const study = caseStudiesData[slug];

  if (!study) {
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
    <div className="flex flex-col min-h-screen pt-20 bg-background">
      
      {/* Hero Section */}
      <section className="py-20 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <Link href="/case-studies">
            <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-12 hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> All Case Studies
            </span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full">
                  {study.category}
                </span>
                <span className="text-white/40 text-sm">{study.year}</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-8 leading-tight">
                {study.title}
              </h1>
              <p className="text-xl text-white/60 font-light leading-relaxed">
                {study.overview}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 lg:border-l lg:border-white/10 lg:pl-16">
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-2 font-bold">Client</span>
                <span className="font-bold text-xl">{study.client}</span>
              </div>
              <div>
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-2 font-bold">Timeline</span>
                <span className="font-bold text-xl">{study.timeline}</span>
              </div>
              <div className="col-span-2">
                <span className="block text-white/40 text-xs uppercase tracking-wider mb-2 font-bold">Services Provided</span>
                <span className="font-medium text-white/80">3D Design, Structural Engineering, AV Integration, Custom Woodworks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="py-12">
        <div className="container mx-auto px-6 md:px-12">
          <div className="aspect-[21/9] w-full rounded-sm overflow-hidden relative">
            <img 
              src={study.img} 
              alt={study.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-16">
              <div>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
                  <span className="text-primary text-xl">01.</span> The Challenge
                </h2>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {study.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
                  <span className="text-primary text-xl">02.</span> The Solution
                </h2>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {study.solution}
                </p>
              </div>
            </div>

            {/* Sidebar Results */}
            <div className="lg:col-span-4">
              <div className="glass-card p-8 md:p-10 border border-white/5 rounded-sm sticky top-32">
                <h3 className="text-2xl font-bold mb-8">Key Outcomes</h3>
                <ul className="space-y-6">
                  {study.results.map((result, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80 font-medium leading-relaxed">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-black text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Got a complex brief?</h2>
          <p className="text-black/80 font-medium mb-10 max-w-xl mx-auto">
            Our engineering and fabrication teams love a challenge. Let's discuss your next big project.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-black text-white hover:bg-black/80 font-bold h-14 px-8 rounded-none">
              CONTACT US TODAY
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
