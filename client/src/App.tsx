import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MessageCircle } from "lucide-react";
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Services } from "@/pages/Services";
import { ServiceDetail } from "@/pages/ServiceDetail";
import { Portfolio } from "@/pages/Portfolio";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { CaseStudies } from "@/pages/CaseStudies";
import { CaseStudyDetail } from "@/pages/CaseStudyDetail";
import { Blog } from "@/pages/Blog";
import { PostDetail } from "@/pages/PostDetail";
import { Contact } from "@/pages/Contact";
import { Careers } from "@/pages/Careers";
import { JobDetail } from "@/pages/JobDetail";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function FloatingWhatsApp() {
  return (
    <a 
      href="https://wa.me/971547098142" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#25D366]/20 hover:scale-110 transition-transform duration-300 z-50"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug" component={ServiceDetail} />
          <Route path="/projects" component={Portfolio} />
          <Route path="/projects/:slug" component={ProjectDetail} />
          <Route path="/case-studies" component={CaseStudies} />
          <Route path="/case-studies/:slug" component={CaseStudyDetail} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={PostDetail} />
          <Route path="/careers" component={Careers} />
          <Route path="/careers/:slug" component={JobDetail} />
          <Route path="/contact" component={Contact} />
          {/* Fallback to 404 */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
