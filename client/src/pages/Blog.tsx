import { Calendar, User } from "lucide-react";
import { Link } from "wouter";
import teamImg from "@/assets/images/about-team.png";
import project1 from "@/assets/images/project-1.png";

const posts = [
  {
    title: "The Future of Sustainable Exhibition Stands",
    category: "Exhibition Design",
    date: "Oct 12, 2025",
    author: "Design Team",
    img: project1,
    excerpt: "Exploring eco-friendly materials and modular designs that reduce waste without compromising on premium aesthetics.",
    slug: "future-of-sustainable-exhibition-stands"
  },
  {
    title: "Mastering AV Integration in Corporate Events",
    category: "Event Production",
    date: "Sep 28, 2025",
    author: "Tech Dept",
    img: teamImg,
    excerpt: "How to seamlessly blend lighting, sound, and visual displays to create truly immersive audience experiences.",
    slug: "mastering-av-integration"
  },
  {
    title: "Trends in Luxury Retail Fitouts for 2026",
    category: "Retail Fitout",
    date: "Sep 15, 2025",
    author: "Creative Dir.",
    img: project1, // Reusing for mockup
    excerpt: "A deep dive into the materials, lighting techniques, and spatial layouts defining the next generation of pop-up shops.",
    slug: "trends-in-luxury-retail-fitouts"
  }
];

export function Blog() {
  return (
    <div className="flex flex-col min-h-screen pt-24 bg-background">
      {/* Header */}
      <section className="py-20 text-center border-b border-white/5 bg-black">
        <div className="container mx-auto px-6">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Insights</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Industry <span className="text-primary">Blog.</span>
          </h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">
            Thoughts, trends, and technical insights from our team of fabrication experts.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <Link key={idx} href={`/blog/${post.slug}`}>
                <div className="glass-card rounded-sm overflow-hidden group cursor-pointer hover:border-primary/30 transition-colors h-full flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.img} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 flex-grow flex flex-col">
                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">
                      {post.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-white/40 pt-6 border-t border-white/10 mt-auto">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3" /> {post.author}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
