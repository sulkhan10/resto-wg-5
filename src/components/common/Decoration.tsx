"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={cn("pointer-events-none fill-current", className)}
    >
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
      {[...Array(12)].map((_, i) => (
        <path 
          key={`petal-1-${i}`}
          d="M50 10 Q60 30 50 50 Q40 30 50 10" 
          transform={`rotate(${30 * i} 50 50)`}
          opacity="0.6"
        />
      ))}
      <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="0.2" />
    </svg>
  );
}

export function Starburst({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  const points = 48;
  const outerRadius = 50;
  const innerRadius = 42;
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    d += (i === 0 ? "M" : "L") + x + "," + y;
  }
  d += "Z";

  return (
    <svg viewBox="0 0 100 100" className={cn("pointer-events-none", className)} fill={color}>
       <path d={d} />
    </svg>
  );
}

export function Splat({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  const points = 36;
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points;
    const variance = (i % 4 === 0) ? 0.95 : (i % 4 === 2) ? 0.85 : 0.9;
    const r = i % 2 === 0 ? 50 : 50 * variance;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    d += (i === 0 ? "M" : "L") + x + "," + y;
  }
  d += "Z";

  return (
    <svg viewBox="0 0 100 100" className={cn("pointer-events-none", className)} fill={color}>
      <path d={d} />
    </svg>
  );
}

export function Wave({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  // Jagged mountain-like wave motif for section transitions
  return (
    <div className={cn("relative w-full overflow-hidden leading-[0]", className)}>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px]" fill={color}>
        <path d="M0,0 L40,40 L80,0 L120,40 L160,0 L200,40 L240,0 L280,40 L320,0 L360,40 L400,0 L440,40 L480,0 L520,40 L560,0 L600,40 L640,0 L680,40 L720,0 L760,40 L800,0 L840,40 L880,0 L920,40 L960,0 L1000,40 L1040,0 L1080,40 L1120,0 L1160,40 L1200,0 V120 H0 Z" />
      </svg>
    </div>
  );
}

export function Badge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.div 
      initial={{ rotate: -15, scale: 0.8 }}
      whileInView={{ rotate: 5, scale: 1 }}
      className={cn("w-28 h-28 rounded-full border-2 border-brand-orange bg-white flex items-center justify-center text-center p-4 shadow-2xl z-20", className)}
    >
       <span className="text-[9px] font-black uppercase tracking-widest text-brand-black leading-tight">{text}</span>
    </motion.div>
  );
}
