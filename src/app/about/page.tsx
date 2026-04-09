"use client";

import { motion } from "framer-motion";
import { MoveRight, Star as StarIcon, Heart, Users, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Mandala, Starburst } from "@/components/common/Decoration";

export default function AboutPage() {
  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden font-sans">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none -translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-maroon animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
                OUR JOURNEY SINCE 1986
              </span>
              <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">
                A Taste of <span className="text-brand-orange text-[100px] md:text-[160px] italic">Heritage</span>
              </h1>
              <p className="text-2xl text-brand-black/60 font-medium max-w-xl leading-tight uppercase tracking-tight">
                Brar&apos;s started as a small family passion and has grown into a beloved brand known for quality and tradition across Canada.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
               <div className="bg-white p-10 rounded-[48px] shadow-2xl border border-gray-100 space-y-4 group hover:bg-brand-orange transition-colors">
                 <h4 className="text-brand-orange text-6xl font-passion uppercase tracking-tighter group-hover:text-white transition-colors">100%</h4>
                 <p className="text-[10px] font-black uppercase tracking-widest text-brand-dark/40 group-hover:text-white/60 transition-colors">VEGETARIAN CHOICE</p>
               </div>
               <div className="bg-white p-10 rounded-[48px] shadow-2xl border border-gray-100 space-y-4 group hover:bg-brand-maroon transition-colors">
                 <h4 className="text-brand-maroon text-6xl font-passion uppercase tracking-tighter group-hover:text-white transition-colors">35+</h4>
                 <p className="text-[10px] font-black uppercase tracking-widest text-brand-dark/40 group-hover:text-white/60 transition-colors">YEARS OF PASSION</p>
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-square relative rounded-[80px] overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1596797038530-2c39da8c2dae?auto=format&fit=crop&q=80&w=1200" alt="Brand Heritage" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2000ms]" />
                <div className="absolute inset-0 bg-brand-orange/10 mix-blend-multiply opacity-40" />
             </div>
             
             {/* Floating Badge */}
             <div className="absolute -bottom-16 -left-16 w-64 h-64 animate-spin-slow">
                <Starburst className="w-full h-full text-brand-orange/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange text-center">AUTHENTIC<br/>QUALITY</span>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Our Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-48">
           {[
             { icon: Heart, title: "FAMILY FIRST", text: "Every recipe we share is a tradition we hold dear. We only serve what we would feed our own family." },
             { icon: ShieldCheck, title: "PURE QUALITY", text: "From the finest spices to the freshest ingredients, we never compromise on the quality of our food." },
             { icon: Users, title: "COMMUNITY", text: "We take pride in being a part of your celebrations, from daily dinners to grand festive functions." }
           ].map((value, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.2 }}
               className="bg-white p-16 rounded-[64px] border border-gray-100 shadow-xl space-y-8 group hover:shadow-2xl transition-all"
             >
                <div className="w-20 h-20 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all">
                   <value.icon size={32} />
                </div>
                <div className="space-y-6">
                   <h3 className="text-4xl font-passion uppercase tracking-tighter text-brand-dark">{value.title}</h3>
                   <p className="text-brand-dark/50 font-medium leading-tight uppercase tracking-tight">{value.text}</p>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Brand Mission Statement */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-brand-dark text-white p-12 md:p-32 rounded-[80px] shadow-[0_50px_100px_rgba(0,0,0,0.3)] relative overflow-hidden text-center"
        >
           <div className="absolute top-0 right-0 p-20 opacity-10">
              <Mandala className="w-[600px] h-[600px] text-white" />
           </div>
           
           <div className="relative z-10 max-w-4xl mx-auto space-y-12">
              <h2 className="text-6xl md:text-8xl font-passion uppercase tracking-tighter leading-none">
                Quality you can <span className="text-brand-orange">Taste</span>.<br/>Heritage you can <span className="text-brand-orange">Feel</span>.
              </h2>
              <p className="text-2xl md:text-3xl text-white/50 font-medium leading-tight uppercase tracking-tight max-w-2xl mx-auto">
                Our mission is to share the authentic flavors of India with every Canadian household, one delicious meal at a time.
              </p>
              
              <div className="pt-12 flex justify-center">
                <Link href="/products" className="bg-brand-orange text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[12px] flex items-center gap-8 hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-brand-orange/40 group">
                   EXPLORE OUR PRODUCTS
                   <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-orange group-hover:translate-x-2 transition-transform">
                      <MoveRight size={20} />
                   </div>
                </Link>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
