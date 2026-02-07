import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const experience = [
  {
    company: "Tech Corp Inc.",
    role: "Senior Frontend Engineer",
    period: "2022 - Present",
    description: "Leading the frontend team in building scalable SaaS products. Migrated legacy codebase to Next.js, improving performance by 40%.",
  },
  {
    company: "Creative Studio",
    role: "Frontend Developer",
    period: "2020 - 2022",
    description: "Collaborated with designers to create award-winning websites. Implemented complex animations and interactive 3D elements.",
  },
  {
    company: "StartUp Ltd.",
    role: "Junior Developer",
    period: "2018 - 2020",
    description: "Developed responsive UI components and integrated RESTful APIs. Maintained documentation and unit tests.",
  },
];

export function Experience() {
  return (
    <SectionWrapper id="experience" delay={0.5}>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Experience</h2>
      
      <div className="relative border-l border-foreground/10 ml-6 md:ml-12 space-y-12">
        {experience.map((item, index) => (
          <div key={index} className="relative pl-8 md:pl-12">
            {/* Timeline Dot */}
            <div className="absolute -left-1.5 top-2 w-3 h-3 bg-primary rounded-full border border-secondary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
            
            <GlassCard className="p-6 relative transition-all duration-300 hover:bg-foreground/5">
              <span className="text-sm text-accent font-mono mb-2 block">{item.period}</span>
              <h3 className="text-xl font-bold text-foreground mb-1">{item.role}</h3>
              <p className="text-muted-foreground text-sm mb-4">{item.company}</p>
              <p className="text-foreground/80 leading-relaxed">
                {item.description}
              </p>
            </GlassCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
