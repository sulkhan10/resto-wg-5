"use client";

import { news } from "@/data/news";
import Link from "next/link";
import { MoveRight, Calendar, Search, X, Star as StarIcon } from "lucide-react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Mandala, Starburst } from "@/components/common/Decoration";

const NEWS_CATEGORIES = ["All", "Latest News", "Company Updates", "Product News", "Summer Refreshments"] as const;

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNews = useMemo(() => {
    return news.filter((n) => {
      const matchCategory = activeCategory === "All" || n.category === activeCategory;
      const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden font-sans">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-maroon animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 border-b-2 border-brand-maroon/5 pb-16">
          <div className="max-w-3xl space-y-8">
            <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
               THE WORLD OF BRAR&apos;S
            </span>
            <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">Spicing Up <span className="text-brand-orange italic drop-shadow-sm">Updates</span></h1>
            <p className="text-xl md:text-2xl text-brand-black/60 font-medium max-w-2xl leading-tight uppercase tracking-tight">
               Stay updated with the latest news, awards, and product launches from the world of Brar&apos;s. Fresh stories from our heritage to your home.
            </p>
          </div>
          
          {/* Enhanced Search Box */}
          <div className="relative group w-full lg:w-[450px]">
             <Search size={24} className="absolute left-8 top-1/2 -translate-y-1/2 text-brand-black/20 group-focus-within:text-brand-orange transition-colors" />
             <input 
               type="text" 
               placeholder="SEARCH STORIES..." 
               className="w-full bg-white border-2 border-gray-100 rounded-full py-7 px-20 text-[12px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all shadow-xl placeholder:text-gray-300"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
             {searchQuery && (
               <button onClick={() => setSearchQuery("")} className="absolute right-8 top-1/2 -translate-y-1/2 text-brand-black/20 hover:text-brand-orange transition-colors">
                  <X size={24} />
               </button>
             )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-24">
          {NEWS_CATEGORIES.map((cat) => (
             <button 
               key={cat} 
               onClick={() => setActiveCategory(cat)}
               className={cn(
                 "px-10 py-4 rounded-full border-2 transition-all font-black uppercase text-[11px] tracking-widest flex items-center gap-3",
                 activeCategory === cat 
                 ? "bg-brand-orange text-white border-brand-orange shadow-2xl shadow-brand-orange/30" 
                 : "bg-white text-brand-dark border-gray-100 hover:border-brand-orange"
               )}
             >
               {activeCategory === cat && <StarIcon className="w-4 h-4 fill-white" />}
               {cat}
             </button>
          ))}
        </div>

        {/* News Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredNews.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="group flex flex-col h-full bg-white rounded-[56px] overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-700"
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800"; }}
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]" 
                   />
                   <div className="absolute top-8 left-8">
                      <span className="bg-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-orange shadow-2xl">
                         {item.category}
                      </span>
                   </div>
                </div>
                
                <div className="p-12 flex flex-col flex-1 space-y-8">
                   <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-brand-maroon/20">
                     <span>{item.date || "AUGUST 15, 2025"}</span>
                     <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/30" />
                     <span>5 MIN READ</span>
                   </div>
                   <h3 className="text-4xl md:text-5xl font-passion uppercase tracking-tighter text-brand-dark flex-1 leading-[0.85] group-hover:text-brand-orange transition-colors">{item.title}</h3>
                   <Link href={`/news/${item.slug}`} className="text-[11px] font-black uppercase tracking-[0.2em] inline-flex items-center gap-4 group/link text-brand-maroon/40 hover:text-brand-orange transition-all pt-10 border-t border-brand-maroon/5 mt-auto">
                      READ FULL STORY
                      <div className="w-10 h-10 rounded-full bg-brand-orange/5 flex items-center justify-center group-hover/link:bg-brand-orange group-hover/link:text-white transition-all">
                        <MoveRight size={20} />
                      </div>
                   </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredNews.length === 0 && (
          <div className="text-center py-40 space-y-12 bg-white rounded-[64px] border-2 border-dashed border-gray-100 shadow-sm">
             <div className="text-[120px] filter grayscale opacity-20 transform -rotate-12 inline-block">📰</div>
             <div className="space-y-4">
                <h3 className="text-6xl font-passion uppercase tracking-tighter text-brand-dark">No stories found</h3>
                <p className="text-xl text-gray-400 font-medium uppercase tracking-tight">Try searching for something else or clearing filters.</p>
             </div>
             <button 
               onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
               className="bg-brand-orange text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-[12px] shadow-2xl hover:scale-110 transition-all"
             >
                VIEW ALL STORIES
             </button>
          </div>
        )}
      </div>

      {/* Decorative Starbursts */}
      <Starburst className="absolute bottom-[10%] left-[-100px] w-64 h-64 text-brand-orange opacity-5 animate-spin-slowest" />
    </div>
  );
}
