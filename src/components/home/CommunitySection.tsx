"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import Link from "next/link";

export function CommunitySection() {
  return (
    <section className="py-48 bg-white overflow-hidden">
      <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
        {/* Left Side: Editorial Typography */}
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-12"
        >
          <div className="space-y-6">
             <span className="text-brand-orange uppercase text-xs font-black tracking-[0.6em] block">
               Growing with Community
             </span>
             <h2 className="text-6xl md:text-[100px] font-alfa uppercase tracking-tighter leading-[0.85] text-brand-black">
               Rooted in <br/><span className="text-brand-orange">Tradition</span>
             </h2>
             <p className="text-xl md:text-2xl text-brand-black/50 font-sans font-medium leading-relaxed max-w-lg">
               Since 1986, we&apos;ve been sharing our love for authentic Indian cuisine with every Canadian neighbor.
             </p>
          </div>
          
          <Link href="/about" className="bg-brand-black text-white px-12 py-6 rounded-[24px] font-black uppercase tracking-widest text-[12px] flex items-center gap-10 hover:bg-brand-orange transition-all shadow-2xl group w-fit">
             LEARN OUR STORY
             <div className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center group-hover:translate-x-2 transition-transform">
                <MoveRight size={22} />
             </div>
          </Link>
        </motion.div>

        {/* Right Side: Featured Story Card (High Parity Imagery) */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative aspect-square rounded-[64px] overflow-hidden shadow-[0_60px_120px_rgba(35,31,32,0.2)] group"
        >
           <img 
             src="https://images.unsplash.com/photo-1596797038558-9da15147814b?auto=format&fit=crop&q=80&w=1200" 
             alt="Community Heritage" 
             className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent" />
           
           <div className="absolute bottom-16 left-16 right-16 space-y-4">
              <span className="text-brand-orange text-[10px] font-black uppercase tracking-[0.4em] block">Legacy Stories</span>
              <h3 className="text-3xl md:text-4xl font-alfa text-white uppercase tracking-tighter leading-none">The Story Behind <br/>The Recipe</h3>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
