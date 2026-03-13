import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const jobs = [
  { id: 1, slug: "senior-3d-designer", title: "Senior 3D Designer", department: "Design Studio", type: "Full-Time", location: "Dubai, UAE" },
  { id: 2, slug: "project-manager", title: "Project Manager (Exhibitions)", department: "Operations", type: "Full-Time", location: "Dubai, UAE" },
  { id: 3, slug: "lead-carpenter", title: "Lead Carpenter", department: "Workshop", type: "Full-Time", location: "Dubai, UAE" },
  { id: 4, slug: "av-technician", title: "AV Technician", department: "Technical", type: "Full-Time", location: "Dubai, UAE" }
];

export function Careers() {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 text-center border-b border-white/5 bg-black">
        <div className="container mx-auto px-6">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Join 5 Team</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Build Your <span className="text-primary">Career.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            We are always looking for passionate designers, engineers, and craftsmen to join our growing team in Dubai.
          </p>
        </div>
      </section>

      {/* Perks/Culture */}
      <section className="py-24 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 text-center rounded-sm">
              <h3 className="text-xl font-bold mb-4">Innovation First</h3>
              <p className="text-white/60 text-sm">Work with the latest fabrication technologies and premium materials on challenging, high-profile projects.</p>
            </div>
            <div className="glass-card p-8 text-center rounded-sm">
              <h3 className="text-xl font-bold mb-4">Growth & Learning</h3>
              <p className="text-white/60 text-sm">Continuous training and opportunities to expand your skill set in a multidisciplinary environment.</p>
            </div>
            <div className="glass-card p-8 text-center rounded-sm">
              <h3 className="text-xl font-bold mb-4">Dynamic Culture</h3>
              <p className="text-white/60 text-sm">Join a diverse, collaborative team where creativity and engineering precision go hand in hand.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Open Positions</h2>
          
          <div className="flex flex-col gap-4">
            {jobs.map((job) => (
              <div key={job.id} className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:border-primary/50 transition-colors cursor-pointer rounded-sm">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <Briefcase className="w-5 h-5 text-primary group-hover:text-black transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-white/50">
                      <span>{job.department}</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                      <span>{job.type}</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full my-auto"></span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>
                <Link href={`/careers/${job.slug}`}>
                  <Button variant="ghost" className="shrink-0 group-hover:bg-primary group-hover:text-black">
                    Apply Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-16 glass-card p-8 text-center rounded-sm border-dashed border-white/20">
            <h3 className="text-2xl font-bold mb-4">Don't see a fit?</h3>
            <p className="text-white/60 mb-6">Send your portfolio and resume directly to us, and we'll keep you in mind for future openings.</p>
            <a href="mailto:info@5team.me">
              <Button variant="outline" className="border-white/20 hover:bg-white/5">
                Email info@5team.me
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
