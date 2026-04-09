"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  text?: string;
  bgColor?: string;
  textColor?: string;
  className?: string;
  fontWeight?: string;
}

export function Marquee({ 
  text = "GELATIN FREE   •   VEGETARIAN   •   EGG FREE   •   HALAL   •   GLUTEN FREE", 
  bgColor = "bg-[#C5B4E3]", 
  textColor = "text-[#231F20]",
  className,
  fontWeight = "font-black"
}: MarqueeProps) {
  return (
    <div className={cn("py-4 md:py-8 overflow-hidden flex items-center relative z-30 border-y-2 border-[#231F20]/5 backdrop-blur-sm", bgColor, className)}>
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap min-w-max gap-32 pr-32"
      >
        {[...Array(8)].map((_, i) => (
          <span 
            key={i} 
            className={cn("text-3xl md:text-5xl font-passion tracking-[-2px] uppercase flex items-center gap-12", textColor, fontWeight)}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
