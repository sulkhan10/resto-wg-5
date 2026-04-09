"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Badge, Splat } from "../common/Decoration";
import { cn } from "@/lib/utils";

export function ValuesSection() {
  return (
    <section className="py-32 md:py-64 bg-[#FCFAF8] overflow-hidden relative">
      <div className="container-wide relative z-10">
                {/* Massive Editorial Header #1 (Top Staggered) */}
        <h2 className="text-[80px] md:text-[180px] font-passion font-black tracking-[-3px] leading-[0.8] uppercase text-[#231F20] relative z-0 -mb-[40px] md:-mb-[80px] translate-x-[-10px] opacity-[0.9]">
            ROOTED IN <br />
            TRADITION,
        </h2>

        <div className="flex flex-col lg:flex-row items-end gap-12 md:gap-16 relative z-10">
           {/* Overlapping Hero Visual (Audit V17 Alignment) */}
            <div className="relative w-full lg:w-[60%] aspect-[16/9] md:aspect-[4/3] rounded-[32px] md:rounded-[48px] overflow-hidden shadow-2xl group border-4 border-white/20">
              <img 
                src="/images/malai-paneer.png" 
                alt="Brar's Kitchen Heritage"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms]"
              />
              
              {/* Signature Editorial Badge Integration */}
              <div className="absolute top-8 md:top-12 right-8 md:right-12 scale-110 md:scale-150 transform rotate-12 z-20">
                 <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#811B48] flex items-center justify-center p-4 md:p-6 text-center shadow-2xl border-4 border-white/40">
                    <span className="text-[10px] md:text-[12px] font-bold uppercase tracking-widest text-[#FCFAF8] leading-tight">
                       INDIAN RECIPES, <br /> CANADIAN MADE
                    </span>
                 </div>
              </div>
           </div>

           {/* Editorial Content (Side-by-Side Hierarchy) */}
           <div className="lg:w-[40%] space-y-8 md:space-y-12 pb-8 md:pb-12">
              <div className="space-y-6 md:space-y-8">
                 <p className="text-[20px] md:text-[36px] font-medium text-[#231F20] tracking-tight leading-[1.2]">
                    We&apos;re on a mission to share our love of authentic, <span className="text-brand-orange">vegetarian Indian cuisine</span> with every Canadian. That&apos;s why you&apos;ll never see food on the shelves that we wouldn&apos;t serve up at our own family function.
                 </p>
                 
                 <Link href="/about" className="bg-[#231F20] text-white px-8 md:px-10 py-4 md:py-5 rounded-[12px] font-bold uppercase tracking-widest text-[12px] md:text-[14px] inline-flex items-center gap-6 md:gap-8 hover:bg-brand-orange transition-all shadow-2xl group w-fit">
                    Learn More
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white text-[#231F20] flex items-center justify-center group-hover:translate-x-2 transition-transform">
                       <ChevronRight className="w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
                    </div>
                 </Link>
              </div>
           </div>
        </div>

        {/* Massive Editorial Header #2 (Bottom Staggered - Audit V17) */}
        <div className="relative">
           <h2 className="text-[80px] md:text-[180px] font-passion font-black tracking-[-3px] leading-[0.8] uppercase text-[#231F20] relative z-0 mt-[-40px] md:mt-[-80px] translate-x-[20px] opacity-[0.9]">
               GROWING WITH <br />
               COMMUNITY
           </h2>
           
           {/* Community Visual Block (Resolving Whitespace Gap) */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.2 }}
             className="mt-12 md:mt-24 ml-auto w-full lg:w-[50%] aspect-[16/9] rounded-[32px] overflow-hidden shadow-2xl relative z-10 border-4 border-white"
           >
              <img 
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200" 
                alt="Brar's Community Engagement"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                 <p className="font-bold uppercase tracking-tight text-xl">Connecting through food since 1986</p>
              </div>
           </motion.div>
        </div>

        {/* Floating Brand Elements (Chromatic Parity Badges) */}
        <div className="absolute bottom-32 left-[-60px] scale-150 transform -rotate-12 z-20 hover:scale-[1.6] transition-transform duration-1000">
           <div className="relative group/splat">
              <Splat className="w-40 h-40 text-brand-orange drop-shadow-2xl animate-spin-slowest opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-white leading-tight">
                    CELEBRATE THE <br /> INDIAN WAY
                 </span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
