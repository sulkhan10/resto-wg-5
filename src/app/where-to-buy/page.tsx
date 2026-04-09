"use client";

import { motion } from "framer-motion";
import { MapPin, Search, MoveRight, ChevronRight, Star as StarIcon } from "lucide-react";
import { Mandala, Starburst } from "@/components/common/Decoration";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function WhereToBuyPage() {
  const [activeStore, setActiveStore] = useState<number | null>(null);

  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden font-sans">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 border-b-2 border-brand-maroon/5 pb-16">
          <div className="max-w-3xl space-y-8">
            <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
               AUTHENTIC TASTE NEAR YOU
            </span>
            <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">Find Brar&apos;s <span className="text-brand-orange">Stocks</span></h1>
            <p className="text-xl md:text-2xl text-brand-black/60 font-medium max-w-2xl leading-tight uppercase tracking-tight">
              Our products are available in major grocery retailers across Canada. Use our locator to find nearest stocks carrying your favorite Brar&apos;s products.
            </p>
          </div>
          
          {/* Enhanced Locator Search */}
          <div className="relative group w-full lg:w-[450px]">
             <Search size={24} className="absolute left-8 top-1/2 -translate-y-1/2 text-brand-black/20 group-focus-within:text-brand-orange transition-colors" />
             <input 
               type="text" 
               placeholder="POSTAL CODE OR CITY..." 
               className="w-full bg-white border-2 border-gray-100 rounded-full py-7 px-20 text-[12px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all shadow-xl placeholder:text-gray-300"
             />
             <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-orange text-white w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg">
                <MoveRight size={24} />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
           {/* Store List Column */}
           <div className="lg:col-span-5 space-y-8 max-h-[900px] overflow-y-auto no-scrollbar pr-4">
              <div className="space-y-6">
                 {[
                   { name: "RESTAURANT & SWEETS (MISSISSAUGA)", address: "190 Statesman Drive, Mississauga, ON", dist: "0.5 km" },
                   { name: "WALMART SUPERCENTRE", address: "800 Matheson Blvd W, Mississauga, ON", dist: "1.2 km" },
                   { name: "REAL CANADIAN SUPERSTORE", address: "3050 Argentia Rd, Mississauga, ON", dist: "2.8 km" },
                   { name: "RESTAURANT & SWEETS (BRAMPTON)", address: "556-558 Main St N, Brampton, ON", dist: "5.4 km" },
                   { name: "NO FRILLS MISSISSAUGA", address: "6085 Creditview Rd, Mississauga, ON", dist: "6.1 km" }
                 ].map((store, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     onMouseEnter={() => setActiveStore(i)}
                     className={cn(
                       "bg-white p-12 rounded-[56px] border-2 transition-all cursor-pointer group shadow-xl relative overflow-hidden",
                       activeStore === i ? "border-brand-orange scale-105" : "border-gray-50 hover:border-brand-orange/30 shadow-sm"
                     )}
                   >
                      {activeStore === i && <Starburst className="absolute top-0 right-0 w-32 h-32 text-brand-orange opacity-[0.05] translate-x-1/2 -translate-y-1/2" />}
                      
                      <div className="flex items-start justify-between mb-8">
                         <div className="space-y-4">
                            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-orange flex items-center gap-2">
                               <MapPin size={12} />
                               STOCKIST
                            </span>
                            <h3 className="text-3xl md:text-4xl font-passion uppercase tracking-tighter text-brand-dark leading-none">{store.name}</h3>
                         </div>
                         <span className="text-[10px] font-black text-brand-orange uppercase bg-brand-orange/5 border border-brand-orange/10 px-4 py-2 rounded-full shadow-sm">{store.dist}</span>
                      </div>
                      <p className="text-[12px] font-black uppercase tracking-widest text-brand-maroon/40 mb-10 leading-relaxed font-sans">{store.address}</p>
                      
                      <div className="flex items-center justify-between pt-8 border-t border-brand-maroon/5 mt-auto">
                        <button className="text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-brand-orange hover:gap-6 transition-all group/btn">
                           GET DIRECTIONS
                           <ChevronRight size={18} className="group-hover/btn:translate-x-1" />
                        </button>
                        <div className={cn(
                           "w-12 h-12 rounded-full border flex items-center justify-center transition-all",
                           activeStore === i ? "bg-brand-orange border-brand-orange text-white" : "border-gray-100 text-gray-300"
                        )}>
                           <MapPin size={20} />
                        </div>
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>

           {/* Interactive Map Visual */}
           <div className="lg:col-span-7 relative h-[600px] lg:h-[900px] rounded-[80px] overflow-hidden border border-gray-100 shadow-[0_50px_100px_rgba(0,0,0,0.05)] bg-[#FDFBF9] group">
              <div className="absolute inset-0 grayscale opacity-40 mix-blend-multiply pointer-events-none">
                 <Mandala className="w-[1200px] h-[1200px] text-brand-maroon animate-spin-slowest absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center p-20 z-10">
                 <div className="text-center space-y-10 group-hover:scale-105 transition-transform duration-700">
                   <div className="w-32 h-32 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange mx-auto animate-pulse shadow-2xl">
                      <MapPin size={48} />
                   </div>
                   <div className="space-y-6">
                      <h4 className="text-5xl font-passion uppercase tracking-tighter text-brand-dark">Interactive Locator</h4>
                      <p className="text-[12px] font-black uppercase tracking-widest text-brand-maroon/30 max-w-sm mx-auto leading-relaxed">Map API integration pending production deployment. Explore the store list to find our products.</p>
                   </div>
                   <button className="btn-primary flex items-center gap-2 group mx-auto">
                      LAUNCH FULL MAP
                      <MoveRight size={20} className="group-hover:translate-x-2 transition-transform" />
                   </button>
                 </div>
              </div>

              {/* Simulated Pins */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[20%] left-[30%] z-20">
                 <div className="w-14 h-14 bg-white rounded-full p-2 shadow-2xl border-2 border-brand-orange flex items-center justify-center">
                    <div className="w-full h-full bg-brand-orange rounded-full flex items-center justify-center text-white font-passion text-xl">1</div>
                 </div>
              </motion.div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute top-[45%] right-[25%] z-20">
                 <div className="w-14 h-14 bg-white rounded-full p-2 shadow-2xl border-2 border-brand-orange flex items-center justify-center">
                    <div className="w-full h-full bg-brand-orange rounded-full flex items-center justify-center text-white font-passion text-xl">2</div>
                 </div>
              </motion.div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute bottom-[30%] left-[45%] z-20">
                 <div className="w-14 h-14 bg-white rounded-full p-2 shadow-2xl border-2 border-brand-orange flex items-center justify-center">
                    <div className="w-full h-full bg-brand-orange rounded-full flex items-center justify-center text-white font-passion text-xl">3</div>
                 </div>
              </motion.div>
              
              {/* Sparkles */}
           </div>
        </div>
      </div>
    </div>
  );
}
