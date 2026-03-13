import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const jobsData = {
  "senior-3d-designer": {
    title: "Senior 3D Designer",
    department: "Design Studio",
    type: "Full-Time",
    location: "Dubai, UAE",
    description: "We are looking for an experienced Senior 3D Designer to join our creative studio. You will be responsible for conceptualizing and rendering high-end exhibition stands, event spaces, and custom fabrication projects.",
    responsibilities: [
      "Develop creative concepts and detailed 3D renders for premium events and exhibitions",
      "Collaborate with the production and engineering teams to ensure designs are structurally viable",
      "Present design concepts to clients and stakeholders",
      "Manage multiple projects simultaneously from concept to final approval"
    ],
    requirements: [
      "5+ years of experience in 3D design for exhibitions and events",
      "Expert proficiency in 3ds Max, V-Ray/Corona, and AutoCAD",
      "Strong understanding of materials, lighting, and fabrication techniques",
      "Excellent communication and presentation skills"
    ]
  },
  "project-manager": {
    title: "Project Manager (Exhibitions)",
    department: "Operations",
    type: "Full-Time",
    location: "Dubai, UAE",
    description: "Join our operations team to lead the execution of high-profile exhibition and event builds. You will ensure projects are delivered on time, within budget, and to our exacting quality standards.",
    responsibilities: [
      "Plan and manage end-to-end project lifecycles from brief to handover",
      "Coordinate between design, workshop, and on-site installation teams",
      "Manage client communications and expectations throughout the build process",
      "Oversee project budgets, procurement, and resource allocation"
    ],
    requirements: [
      "Minimum 4 years experience in project management within the event/exhibition industry",
      "Proven track record of delivering complex, large-scale builds",
      "Strong leadership and problem-solving abilities",
      "Ability to work under pressure and manage tight deadlines"
    ]
  },
  "lead-carpenter": {
    title: "Lead Carpenter",
    department: "Workshop",
    type: "Full-Time",
    location: "Dubai, UAE",
    description: "We need a highly skilled Lead Carpenter to oversee custom woodworks in our Dubai fabrication facility. You will lead a team of craftsmen to build premium, bespoke structures.",
    responsibilities: [
      "Lead and supervise a team of carpenters in the workshop",
      "Read and interpret technical production drawings",
      "Ensure all wooden structures are built to precise specifications and premium finishes",
      "Maintain a safe and efficient working environment"
    ],
    requirements: [
      "7+ years of professional carpentry experience, preferably in exhibitions or luxury fit-outs",
      "Expertise in operating standard woodworking machinery and hand tools",
      "Deep knowledge of different wood types, veneers, and laminates",
      "Leadership experience managing a workshop team"
    ]
  },
  "av-technician": {
    title: "AV Technician",
    department: "Technical",
    type: "Full-Time",
    location: "Dubai, UAE",
    description: "Our technical team is expanding. We are seeking an AV Technician with expertise in LED screens, lighting, and sound integration for large-scale events and installations.",
    responsibilities: [
      "Setup, operate, and dismantle audio, video, and lighting equipment",
      "Configure and map complex LED screen installations",
      "Troubleshoot technical issues on-site during live events",
      "Maintain and inventory all AV equipment in the warehouse"
    ],
    requirements: [
      "3+ years experience as an AV Technician in the live events industry",
      "Strong knowledge of LED processing (Novastar, Brompton) and screen mapping",
      "Experience with professional lighting desks and PA systems",
      "Flexibility to work varied hours including nights and weekends during peak event seasons"
    ]
  }
};

export function JobDetail() {
  const [match, params] = useRoute("/careers/:slug");
  const { toast } = useToast();
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return null;

  const slug = params.slug as keyof typeof jobsData;
  const job = jobsData[slug];

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Job Not Found</h1>
          <Link href="/careers">
            <Button variant="outline">Return to Careers</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Application Submitted",
      description: "Thank you for applying. Our HR team will review your application and get back to you shortly.",
    });
    // Reset form would go here
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-background">
      
      {/* Header */}
      <section className="py-20 border-b border-white/5 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <Link href="/careers">
            <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
            </span>
          </Link>
          
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
              {job.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-white/60 mb-8">
              <span className="px-4 py-2 bg-white/5 rounded-full">{job.department}</span>
              <span className="px-4 py-2 bg-white/5 rounded-full">{job.type}</span>
              <span className="px-4 py-2 bg-white/5 rounded-full">{job.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Job Details */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">About the Role</h3>
                <p className="text-white/70 text-lg leading-relaxed font-light">
                  {job.description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Key Responsibilities</h3>
                <ul className="space-y-4">
                  {job.responsibilities.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-white/70">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Requirements</h3>
                <ul className="space-y-4">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-white/70">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="glass-card p-8 border border-white/5 rounded-sm sticky top-32">
                <h3 className="text-2xl font-bold mb-6">Apply Now</h3>
                <form onSubmit={handleApply} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-white/70 mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/70 mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/70 mb-2">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="+971 50 123 4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/70 mb-2">Portfolio / LinkedIn URL</label>
                    <input 
                      type="url" 
                      className="w-full bg-black/50 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="https://"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/70 mb-2">Upload CV/Resume *</label>
                    <div className="w-full bg-black/50 border border-white/10 border-dashed rounded-sm px-4 py-8 text-center cursor-pointer hover:border-primary/50 transition-colors">
                      <span className="text-white/50 text-sm">Click to upload or drag and drop (PDF, DOCX)</span>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-primary text-black hover:bg-white font-bold h-12 rounded-none">
                    SUBMIT APPLICATION
                  </Button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
