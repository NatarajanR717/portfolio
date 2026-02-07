import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps extends HTMLMotionProps<"section"> {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export function SectionWrapper({ children, className, id, delay = 0, ...props }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={cn("relative py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto w-full", className)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
