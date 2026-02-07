import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online stores, featuring real-time data visualization and inventory management.",
    tags: ["Next.js", "Tailwind CSS", "Recharts", "Supabase"],
    links: { demo: "#", github: "#" },
  },
  {
    title: "AI Chat Application",
    description: "Real-time chat interface powered by LLMs, with streaming responses and markdown support.",
    tags: ["React", "OpenAI API", "Socket.io", "Framer Motion"],
    links: { demo: "#", github: "#" },
  },
  {
    title: "SaaS Landing Page",
    description: "High-converting landing page with 3D elements and smooth scroll animations.",
    tags: ["Three.js", "React Three Fiber", "GSAP"],
    links: { demo: "#", github: "#" },
  },
];

export function Projects() {
  return (
    <SectionWrapper id="projects" delay={0.4}>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Featured Work</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <GlassCard key={index} className="flex flex-col h-full group" hoverEffect>
            {/* Project Image Placeholder */}
            <div className="h-48 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 mb-6 flex items-center justify-center overflow-hidden relative">
                 <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300" />
                 <span className="text-muted-foreground font-mono text-sm">Project Preview</span>
            </div>

            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
            <p className="text-muted-foreground mb-6 flex-grow">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-auto">
              <Button variant="outline" size="sm" icon={<ExternalLink size={16} />}>
                Demo
              </Button>
              <Button variant="ghost" size="sm" icon={<Github size={16} />}>
                Code
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
