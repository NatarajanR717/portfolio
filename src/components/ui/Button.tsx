import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
}

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  className, 
  icon,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-primary text-background hover:brightness-110 shadow-lg shadow-primary/25 border border-primary/20",
    secondary: "bg-secondary text-white hover:brightness-110 shadow-lg shadow-secondary/25 border border-secondary/20",
    outline: "glass hover:bg-foreground/10 text-primary border-foreground/10 hover:border-primary/30",
    ghost: "bg-transparent hover:bg-foreground/5 text-muted-foreground hover:text-foreground",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
      {icon && <span className="text-current">{icon}</span>}
      
      {/* Glow effect for primary/secondary buttons */}
      {(variant === "primary" || variant === "secondary") && (
        <div className="absolute inset-0 -z-10 rounded-full bg-inherit blur-md opacity-40 group-hover:opacity-60 transition-opacity" />
      )}
    </motion.button>
  );
}
