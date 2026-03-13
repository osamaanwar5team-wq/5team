import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import officeImg from "@/assets/images/contact-office.png";

export function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We've received your request and will get back to you shortly.",
    });
  };
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 bg-black text-center border-b border-white/5">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Let's <span className="text-primary">Connect.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            Have a project in mind? Request a quote or drop by our facility in Dubai.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <div className="mb-12">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <p className="text-white/60 font-light leading-relaxed">
                  We operate from a fully equipped fabrication facility in Ras Al Khor, perfectly positioned to serve all of Dubai and the wider UAE.
                </p>
              </div>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6 glass-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Our Facility</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Warehouse 7<br />
                      Ras Al Khor Industrial Area 2<br />
                      Dubai UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 glass-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Call Us</h4>
                    <p className="text-white/60 text-sm flex flex-col gap-1">
                      <span>+971 4 346 9241</span>
                      <span>+971 54 709 8142</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 glass-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">Email</h4>
                    <a href="mailto:info@5team.me" className="text-white/60 text-sm hover:text-primary transition-colors">
                      info@5team.me
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass-card p-8 md:p-12 rounded-lg border border-white/10 relative overflow-hidden">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
              
              <h3 className="text-2xl font-bold mb-8 relative z-10">Request a Quote</h3>
              
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Name</label>
                    <Input placeholder="John Doe" className="bg-black/50 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Email</label>
                    <Input type="email" placeholder="john@company.com" className="bg-black/50 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Phone Number</label>
                    <Input placeholder="+971 50 000 0000" className="bg-black/50 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Company Name</label>
                    <Input placeholder="Your Company LLC" className="bg-black/50 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/50 uppercase tracking-wider">Project Details</label>
                  <Textarea 
                    placeholder="Tell us about what you want to build..." 
                    className="bg-black/50 border-white/10 focus-visible:ring-primary min-h-[150px] resize-none"
                  />
                </div>

                <Button className="w-full bg-primary text-black hover:bg-white font-bold h-14 rounded-none text-lg">
                  SEND MESSAGE
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Image / Map placeholder area */}
      <section className="h-[400px] w-full relative">
        <img 
          src={officeImg} 
          alt="5 Team Warehouse Exterior" 
          className="w-full h-full object-cover grayscale opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <a 
             href="https://maps.google.com/?q=Warehouse+7+Ras+Al+Khor+Industrial+Area+2+Dubai+UAE" 
             target="_blank" 
             rel="noopener noreferrer" 
             className="pointer-events-auto"
           >
             <Button variant="outline" className="bg-black/50 backdrop-blur-sm border-white/20 hover:bg-primary hover:text-black hover:border-primary">
               VIEW ON GOOGLE MAPS
             </Button>
           </a>
        </div>
      </section>
    </div>
  );
}
