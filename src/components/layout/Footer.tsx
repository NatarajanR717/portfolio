import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-background/20 backdrop-blur-sm py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Natarajan R. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
           <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={18} /></a>
           <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={18} /></a>
           <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
