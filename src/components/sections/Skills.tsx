import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
  Backend: ["Node.js", "Express", "PostgreSQL", "Prisma", "Supabase"],
  Tools: ["Git", "Docker", "Figma", "VS Code", "Vercel"],
};

export function Skills() {
  return (
    <SectionWrapper id="skills" delay={0.3}>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Stats & Skills</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Object.entries(skills).map(([category, items], index) => (
          <GlassCard key={category} className="h-full" hoverEffect>
            <h3 className="text-xl font-semibold mb-6 text-accent border-b border-foreground/10 pb-2 inline-block">
              {category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {items.map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 rounded-full text-sm bg-foreground/5 border border-foreground/10 text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
