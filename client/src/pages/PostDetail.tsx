import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";
import teamImg from "@/assets/images/about-team.png";
import project1 from "@/assets/images/project-1.png";

const postsData = {
  "sustainable-exhibition-stands": {
    title: "The Future of Sustainable Exhibition Stands",
    category: "Exhibition Design",
    date: "Oct 12, 2025",
    author: "Design Team",
    img: project1,
    content: "Sustainability is no longer a buzzword; it's a necessity. In the exhibition industry, the shift towards eco-friendly materials and modular designs is transforming how we build spaces. By utilizing recyclable aluminum frames, sustainable wood alternatives, and energy-efficient LED lighting, we can significantly reduce the carbon footprint of large-scale events without compromising on the premium aesthetic our clients expect.\n\nFurthermore, modular designs allow for structures to be repurposed across multiple events, offering both environmental and economic benefits. At 5 Team, we are committed to integrating these practices into our core fabrication processes."
  },
  "av-integration-events": {
    title: "Mastering AV Integration in Corporate Events",
    category: "Event Production",
    date: "Sep 28, 2025",
    author: "Tech Dept",
    img: teamImg,
    content: "The success of a corporate event often hinges on the quality of its audiovisual (AV) integration. Seamlessly blending lighting, sound, and visual displays creates truly immersive audience experiences that captivate attendees from start to finish.\n\nModern AV solutions require meticulous planning and execution. From precision-mapped LED screens that curve around custom staging to dynamic lighting that adapts to the mood of the presentation, every element must work in harmony. Our technical team ensures that all cabling and rigging are flawlessly hidden, allowing the technology to shine without exposing the mechanics behind it."
  },
  "luxury-retail-trends-2026": {
    title: "Trends in Luxury Retail Fitouts for 2026",
    category: "Retail Fitout",
    date: "Sep 15, 2025",
    author: "Creative Dir.",
    img: project1,
    content: "The landscape of luxury retail is evolving rapidly. As we look towards 2026, the focus is shifting towards experiential spaces that offer more than just a transaction. Pop-up shops and permanent fitouts alike are embracing tactile materials, bespoke joinery, and interactive digital elements.\n\nWarm, ambient lighting combined with rich textures like natural stone and brushed metals create an inviting atmosphere. At the same time, brands are demanding faster turnaround times for temporary installations without sacrificing the high-end feel. Our fabrication facility is perfectly equipped to meet these demands, delivering uncompromising quality at speed."
  }
};

export function PostDetail() {
  const [match, params] = useRoute("/blog/:slug");
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return null;

  const slug = params.slug as keyof typeof postsData;
  const post = postsData[slug];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link href="/blog">
            <Button variant="outline">Return to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-background">
      {/* Header */}
      <section className="py-20 border-b border-white/5 bg-black">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
          <Link href="/blog">
            <span className="inline-flex items-center text-primary text-sm font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
            </span>
          </Link>
          <br/>
          <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full mb-6 inline-block">
            {post.category}
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center gap-6 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {post.date}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" /> {post.author}
            </div>
          </div>
        </div>
      </section>

      {/* Main Image */}
      <section className="py-12">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <div className="aspect-[21/9] w-full rounded-sm overflow-hidden relative">
            <img 
              src={post.img} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="prose prose-invert prose-lg max-w-none">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-white/70 leading-relaxed font-light mb-6">
                {paragraph}
              </p>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
            <span className="text-white/40 text-sm font-medium uppercase tracking-wider">Share this article</span>
            <div className="flex gap-4">
              <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5">LinkedIn</Button>
              <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5">Twitter</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
