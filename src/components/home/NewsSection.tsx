"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NEWS_TABS = [
  {
    id: "latest",
    label: "LATEST NEWS",
    title: "A TASTE OF TRADITION: BRAR'S AT THE GLOBAL FOOD EXPO",
    date: "OCTOBER 12, 2024",
    description: "Experience how we're bringing authentic Indian vegetarian flavors to the world stage. Our latest showcase features our signature Malai Paneer.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f40388081?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#FFB800]",
    textColor: "text-[#231F20]"
  },
  {
    id: "company",
    label: "COMPANY UPDATES",
    title: "OUR SMALL STORY WINS BIG AT THE MARKETING AWARDS",
    date: "AUGUST 6, 2025",
    description: "The 'Growing With You' campaign, highlighting the importance of family and connection, earned Silver and Bronze recognitions.",
    image: "https://images.unsplash.com/photo-1563911854428-111d141e97de?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#00AEEF]",
    textColor: "text-white"
  },
  {
    id: "products",
    label: "PRODUCT NEWS",
    title: "CLASSIC SAMOSAS NOW AVAILABLE IN CONVENIENT PACKS",
    date: "AUGUST 15, 2024",
    description: "Our world-famous samosas are now available in easy-to-carry, high-density packs for on-the-go snacking.",
    image: "https://images.unsplash.com/photo-1601050641455-da28fb870047?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#C5B4E3]",
    textColor: "text-[#231F20]"
  },
  {
    id: "refreshments",
    label: "SUMMER REFRESHMENTS",
    title: "COOL DOWN WITH BRAR'S SUMMER FAVORITES",
    date: "JUNE 01, 2024",
    description: "Beat the heat with our refreshing Mango Lassi and authentic Badam Milk. Made with pure ingredients and traditional cooling spices.",
    image: "https://images.unsplash.com/photo-1571006682855-6e541f98d009?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#FF4900]",
    textColor: "text-white"
  }
];

export function NewsSection() {
  const [activeTab, setActiveTab] = useState(NEWS_TABS[1]); // Default to company for V17 Parity Match

  return (
    <section className="py-24 md:py-32 bg-[#FCFAF8] overflow-hidden relative">
      <div className="container-wide">
        
        {/* Massive Overlay Section Title (Audit V17 Parity) */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-0 pointer-events-none opacity-[0.08] select-none">
            <h2 className="text-[200px] md:text-[400px] font-passion font-black tracking-tighter leading-none whitespace-nowrap uppercase text-[#231F20]">
                THE WORLD OF BRAR&apos;S
            </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-1 border-2 border-[#231F20]/5 rounded-[48px] overflow-hidden shadow-2xl min-h-[750px] relative z-10">
           {NEWS_TABS.map((tab) => (
             <div 
               key={tab.id}
               onClick={() => setActiveTab(tab)}
               className={cn(
                 "relative transition-all duration-700 cursor-pointer group overflow-hidden flex flex-col",
                 activeTab.id === tab.id ? "lg:flex-[4] " + tab.color : "lg:flex-[0.5] bg-[#EBEBEB]"
               )}
             >
                {/* Vertical Sidebar Label (Inactive) */}
                <div className={cn(
                   "absolute inset-y-0 left-0 w-20 flex items-center justify-center transition-opacity duration-500",
                   activeTab.id === tab.id ? "opacity-0 pointer-events-none" : "opacity-100"
                )}>
                   <span className="font-bold uppercase tracking-[0.4em] rotate-[-90deg] whitespace-nowrap text-[16px] text-brand-black/40">
                      {tab.label}
                   </span>
                </div>

                {/* Expanded Content Layout (Audit V17 High-Fidelity Active State) */}
                <AnimatePresence mode="wait">
                   {activeTab.id === tab.id && (
                     <motion.div 
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                        className="flex-1 flex flex-col lg:flex-row p-12 lg:p-24 gap-12 lg:gap-20 h-full"
                     >
                        {/* News Image Block */}
                        <div className="lg:w-[50%] relative aspect-[4/3] lg:aspect-auto rounded-[32px] overflow-hidden shadow-2xl self-center h-[90%]">
                           <img 
                              src={tab.image} 
                              alt={tab.title}
                              onError={(e) => {
                                e.currentTarget.src = "https://images.unsplash.com/photo-1546548970-71785318a17b?w=800";
                              }}
                              className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-110"
                           />
                           <div className={cn("absolute top-8 left-8 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl bg-white text-[#231F20]")}>
                              {tab.label}
                           </div>
                        </div>

                        {/* News Content Hierarchy */}
                        <div className={cn("flex-1 space-y-12 flex flex-col justify-center", tab.textColor)}>
                           <div className="space-y-8">
                              <span className="font-bold uppercase text-[14px] tracking-widest opacity-60">{tab.date}</span>
                              <h3 className="text-5xl md:text-[100px] font-passion font-black tracking-[-3px] leading-[0.8] uppercase">
                                 {tab.title}
                              </h3>
                              <p className="text-[20px] md:text-[24px] font-medium opacity-80 max-w-xl leading-snug">
                                 {tab.description}
                              </p>
                           </div>

                           <Link href={`/news/${tab.id}`} className="bg-white text-[#231F20] px-10 py-5 rounded-[12px] font-bold uppercase tracking-widest text-[14px] inline-flex items-center gap-6 hover:bg-[#231F20] hover:text-white transition-all shadow-2xl group w-fit">
                              Read More
                              <div className="w-8 h-8 rounded-full bg-[#231F20] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#231F20] transition-colors">
                                 <ChevronRight size={18} strokeWidth={3} />
                              </div>
                           </Link>
                        </div>
                     </motion.div>
                   )}
                </AnimatePresence>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
