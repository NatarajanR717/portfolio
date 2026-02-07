import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Code2, Rocket, Zap } from "lucide-react";
import Image from "next/image";

export function About() {
  const highlights = [
    {
      icon: <Code2 className="text-secondary" size={32} />,
      title: "Clean Code",
      description: "Writing scalable, maintainable, and modern code is my priority.",
    },
    {
      icon: <Zap className="text-accent" size={32} />,
      title: "High Performance",
      description: "Optimizing for speed and efficiency to deliver smooth user experiences.",
    },
    {
      icon: <Rocket className="text-primary" size={32} />,
      title: "Modern Tech",
      description: "Leveraging the latest frameworks and tools to build futuristic apps.",
    },
  ];

  return (
    <SectionWrapper id="about" className="relative z-10" delay={0.2}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            I am a passionate Frontend Developer with a keen eye for design and a strong focus on user experience. 
            I specialize in building responsive, accessible, and performant web applications using modern technologies.
            <br /><br />
            My journey bridges the gap between design and engineering, ensuring that every pixel is perfect and every interaction is smooth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((item, index) => (
              <GlassCard key={index} className="p-4 flex flex-col items-center text-center gap-3" hoverEffect>
                {item.icon}
                <h3 className="font-semibold text-foreground">{item.title}</h3>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Visual / Image Placeholder */}
         <GlassCard className="h-[500px] w-full relative overflow-hidden group p-0 aspect-[3/4]">
            <Image 
               src="/profile.jpg"
               alt="Profile"
               fill
               className="object-cover transition-transform duration-500 group-hover:scale-105"
             />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
             {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 rounded-full blur-2xl mix-blend-overlay" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/30 rounded-full blur-2xl mix-blend-overlay" />
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
