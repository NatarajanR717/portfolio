import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <SectionWrapper id="contact" delay={0.6} className="pb-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Get In Touch</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Let's work together</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
                I'm currently available for freelance projects and full-time opportunities. 
                If you have a project that needs some creative touch, feel free to reach out.
            </p>
            
            <div className="space-y-4">
                <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="p-3 rounded-full bg-foreground/5 border border-foreground/10">
                        <Mail size={20} className="text-primary" />
                    </div>
                    <span>hello@example.com</span>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="p-3 rounded-full bg-foreground/5 border border-foreground/10">
                        <Phone size={20} className="text-primary" />
                    </div>
                    <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                     <div className="p-3 rounded-full bg-foreground/5 border border-foreground/10">
                        <MapPin size={20} className="text-primary" />
                    </div>
                    <span>San Francisco, CA</span>
                </div>
            </div>
        </div>

        {/* Contact Form */}
        <GlassCard className="p-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-foreground/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50 text-foreground"
                    />
                </div>
                
                 <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                    <input 
                        type="email" 
                        id="email" 
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-foreground/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50 text-foreground"
                    />
                </div>
                
                 <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                    <textarea 
                        id="message" 
                        rows={4} 
                        placeholder="Tell me about your project..."
                        className="w-full px-4 py-3 rounded-lg bg-foreground/5 border border-foreground/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50 text-foreground resize-none"
                    />
                </div>
                
                <Button className="w-full">Send Message</Button>
            </form>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
