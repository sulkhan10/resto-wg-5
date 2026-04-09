"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { Mandala, Badge } from "../common/Decoration";

export function BrandStory() {
  return (
    <section className="relative py-48 bg-brand-offwhite overflow-hidden">
      {/* Decorative Mandala Background (High Parity) */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] opacity-10 -translate-y-1/2 translate-x-1/2 pointer-events-none">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      {/* Subtle Background Texture/Image */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1585932231552-2999585d5321?auto=format&fit=crop&q=80&w=2000" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-32 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-16"
        >
          <div className="space-y-8">
             <span className="text-brand-orange uppercase text-xs font-black tracking-[0.6em] block">
               ESTABLISHED 1986
             </span>
             <h2 className="text-7xl md:text-[120px] font-alfa uppercase tracking-tighter leading-[0.75] text-brand-black">
               Rooted in <br/><span className="text-brand-orange">Tradition</span>
             </h2>
             <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-brand-black/20 leading-none font-sans">Growing with <br/>Community</h3>
          </div>
          
          <div className="flex flex-wrap gap-8">
             <div className="bg-white p-8 shadow-2xl rounded-[32px] flex items-center gap-6 border border-gray-100 group hover:border-brand-orange/50 transition-all">
                <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">✨</div>
                <div className="space-y-1">
                   <span className="text-[11px] font-black uppercase tracking-widest text-brand-black block">CELEBRATE</span>
                   <span className="text-[9px] font-black uppercase tracking-widest text-brand-black/40 block">THE INDIAN WAY</span>
                </div>
             </div>
             <div className="bg-white p-8 shadow-2xl rounded-[32px] flex items-center gap-6 border border-gray-100 group hover:border-brand-orange/50 transition-all">
                <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🍁</div>
                <div className="space-y-1">
                   <span className="text-[11px] font-black uppercase tracking-widest text-brand-black block">CANADIAN MADE</span>
                   <span className="text-[9px] font-black uppercase tracking-widest text-brand-black/40 block">TRADITIONAL RECIPES</span>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Story Card with Floating Badge (High Parity Detail) */}
        <div className="relative">
           <motion.div 
             initial={{ rotate: 10, scale: 0.8 }}
             whileInView={{ rotate: -15, scale: 1.2 }}
             viewport={{ once: true }}
             className="absolute -top-16 -left-16 z-20 hidden md:block"
           >
              <Badge text="VEGETARIAN 100%" className="border-white/50 text-brand-black shadow-2xl scale-125" />
           </motion.div>
           
           <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-brand-black text-white p-14 md:p-24 rounded-[48px] relative overflow-hidden shadow-[0_60px_120px_rgba(35,31,32,0.5)]"
           >
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Mandala className="w-48 h-48 text-white" />
              </div>
              
              <p className="text-2xl md:text-5xl font-black uppercase tracking-tight leading-[0.9] mb-16 font-sans">
                &quot;We&apos;re sharing our love of authentic Indian cuisine with every Canadian. We won&apos;t serve what we wouldn&apos;t serve our family.&quot;
              </p>
              
              <Link href="/about" className="bg-brand-orange text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[12px] flex items-center gap-8 hover:scale-110 active:scale-95 transition-all group w-fit shadow-2xl">
                 LEARN MORE
                 <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-orange group-hover:translate-x-2 transition-transform shadow-xl">
                    <MoveRight size={22} />
                 </div>
              </Link>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
