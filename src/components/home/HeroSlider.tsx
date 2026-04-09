"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Mandala, Badge, Splat } from "../common/Decoration";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?auto=format&fit=crop&q=80&w=1200",
    title: "YOGURT &", 
    subTitle: "CILANTRO", 
    productName: "DAHI KE KEBAB",
    bgColor: "bg-[#FFB800]", 
    badge: "PROUD FAMILY RECIPE MADE IN CANADA",
    textColor: "text-[#FF4900]",
    accentColor: "text-[#231F20]"
  },
  {
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=1200",
    title: "MADE WITH",
    subTitle: "MALAI PANEER",
    productName: "PANEER TIKKA",
    bgColor: "bg-[#FF4900]", 
    badge: "MADE WITH PANEER MADE IN CANADA",
    textColor: "text-white",
    accentColor: "text-[#FFB800]"
  }
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearInterval(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 12000); 

    return () => resetTimeout();
  }, [current]);

  const goToSlide = (index: number) => {
    resetTimeout();
    setCurrent(index);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
     if (!containerRef.current) return;
     const { left, top, width, height } = containerRef.current.getBoundingClientRect();
     const x = (e.clientX - left) / width - 0.5;
     const y = (e.clientY - top) / height - 0.5;
     setMousePos({ x, y });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn("relative min-h-[600px] md:h-screen md:min-h-[800px] overflow-hidden transition-colors duration-1000 flex items-center justify-center pt-32 pb-20 md:pt-20 md:pb-0", slides[current].bgColor)}
    >
      <AnimatePresence mode="wait">
        <motion.div
  key={current}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 1 }}
  className="absolute inset-0 flex items-center"
>
  {/* Signature Background Starburst */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] md:w-[1800px] md:h-[1800px] opacity-10 pointer-events-none">
     <Splat className="w-full h-full text-white animate-spin-slowest" />
  </div>

  <div className="container-wide grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 px-6">
     <div className="space-y-6 md:space-y-10 order-2 md:order-1">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.3 }}
           className="space-y-2 md:space-y-4"
        >
           <span className="text-brand-black/20 uppercase text-[10px] md:text-[12px] font-black tracking-[0.5em] block translate-x-1 md:translate-x-2">
               {slides[current].productName}
           </span>
           <div className="space-y-0">
              <h1 className={cn("text-5xl md:text-[100px] font-passion leading-none md:leading-[80px] tracking-[-2px] md:tracking-[-3px] uppercase", slides[current].textColor)}>
                 {slides[current].title}
              </h1>
              <h2 className={cn("text-4xl md:text-[80px] font-passion uppercase tracking-[-2px] md:tracking-[-3px] leading-none md:leading-[70px]", slides[current].accentColor)}>
                 {slides[current].subTitle}
              </h2>
           </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-6 md:pt-10">
           <Link href="/where-to-buy" className="bg-[#231F20] text-white px-6 md:px-8 py-4 md:py-5 rounded-[12px] font-black uppercase tracking-widest text-[10px] md:text-[12px] flex items-center gap-6 md:gap-8 hover:scale-105 active:scale-95 transition-all shadow-2xl group w-full md:w-fit justify-between">
              FIND PRODUCT
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white text-brand-dark flex items-center justify-center group-hover:translate-x-2 transition-all">
                 <MoveRight size={16} />
              </div>
           </Link>
           <Link href="/products" className="bg-white text-[#231F20] px-6 md:px-8 py-4 md:py-5 rounded-[12px] font-black uppercase tracking-widest text-[10px] md:text-[12px] flex items-center gap-6 md:gap-8 hover:scale-105 active:scale-95 transition-all shadow-xl group border border-black/5 w-full md:w-fit justify-between">
              VIEW PRODUCTS
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#231F20] text-white flex items-center justify-center group-hover:translate-x-2 transition-all">
                 <MoveRight size={16} />
              </div>
           </Link>
        </div>
     </div>

     <div className="relative order-1 md:order-2 flex justify-center h-full items-center py-8 md:py-0">
        <motion.div
           initial={{ scale: 0.8, opacity: 0, y: 50 }}
           animate={{ 
              scale: 1, 
              opacity: 1, 
              x: mousePos.x * 40,
              y: mousePos.y * 40
           }}
           transition={{ duration: 1.5, type: "spring", damping: 15 }}
           className="relative z-20 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[600px] lg:h-[600px]"
        >
           <img 
             src={slides[current].image} 
             alt={slides[current].title} 
             className="w-full h-full object-contain filter drop-shadow-[0_40px_80px_rgba(35,31,32,0.3)] md:drop-shadow-[0_80px_150px_rgba(35,31,32,0.4)] transition-all duration-700"
             onError={(e) => {
               (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?auto=format&fit=crop&q=80&w=1200";
             }}
           />
        </motion.div>

        {/* Signature Brand Badge Integration */}
        <div className="absolute top-[5%] -right-4 md:-right-20 z-30 transform rotate-12 scale-90 md:scale-125">
           <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-white/20 bg-[#811B48] flex items-center justify-center p-4 md:p-6 text-center shadow-2xl">
             <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white leading-tight">
                {slides[current].badge}
             </span>
           </div>
        </div>
     </div>
  </div>
</motion.div>
      </AnimatePresence>


      <div className="absolute bottom-16 right-16 md:right-32 flex items-center gap-12 z-40">
         <div className="flex gap-4">
            {slides.map((_, i) => (
              <button 
                key={i} 
                onClick={() => goToSlide(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-700", 
                  i === current ? "bg-[#231F20] w-20" : "bg-[#231F20]/10 hover:bg-[#231F20]/30 w-10"
                )} 
              />
            ))}
         </div>
         <div className="flex gap-6">
           <button onClick={() => goToSlide((current - 1 + slides.length) % slides.length)} className="w-12 h-12 rounded-full border-2 border-[#231F20]/5 flex items-center justify-center text-[#231F20] hover:bg-[#231F20] hover:text-white transition-all shadow-xl">
             <ChevronLeft size={20} strokeWidth={3} />
           </button>
           <button onClick={() => goToSlide((current + 1) % slides.length)} className="w-12 h-12 rounded-full border-2 border-[#231F20]/5 flex items-center justify-center text-[#231F20] hover:bg-[#231F20] hover:text-white transition-all shadow-xl">
             <ChevronRight size={20} strokeWidth={3} />
           </button>
         </div>
      </div>
    </section>
  );
}
