"use client";

import * as React from "react";
import { Moon, Sun, Monitor, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button variant="ghost" size="sm" className="w-10 h-10 p-0"><span className="sr-only">Toggle theme</span></Button>;
  }

  const themes = [
    { name: "light", icon: <Sun size={18} />, label: "Light" },
    { name: "dark", icon: <Moon size={18} />, label: "Dark" },
    { name: "midnight", icon: <Sparkles size={18} />, label: "Midnight" },
    { name: "system", icon: <Monitor size={18} />, label: "System" },
  ];

  const currentTheme = themes.find(t => t.name === theme) || themes[1];

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className="w-10 h-10 p-0 rounded-full border border-white/10"
        onClick={() => setIsOpen(!isOpen)}
      >
        {currentTheme.icon}
        <span className="sr-only">Toggle theme</span>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.1 }}
            className="absolute right-0 mt-2 w-36 py-2 rounded-xl glass border border-white/10 bg-black/50 backdrop-blur-xl flex flex-col gap-1 z-50 shadow-xl"
            onMouseLeave={() => setIsOpen(false)}
          >
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => {
                  setTheme(t.name);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-white/10 ${
                  theme === t.name ? "text-cyan-400 bg-white/5" : "text-gray-300"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
