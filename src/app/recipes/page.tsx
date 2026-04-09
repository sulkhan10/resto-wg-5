"use client";

import { useState, useMemo } from "react";
import { recipes } from "@/data/recipes";
import Link from "next/link";
import { MoveRight, Clock, Search, X, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Mandala } from "@/components/common/Decoration";

const RECIPE_TAGS = ["All", "Appetizer", "Dessert", "Main Course", "Healthy", "Breakfast", "Traditional"] as const;

export default function RecipesPage() {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecipes = useMemo(() => {
    return recipes.filter((r) => {
      const matchTag = activeTag === "All" || r.tags.includes(activeTag as any);
      const matchSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchTag && matchSearch;
    });
  }, [activeTag, searchQuery]);

  return (
    <div className="pt-48 pb-32 bg-white min-h-screen relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 border-b-2 border-brand-maroon/5 pb-16">
          <div className="max-w-3xl space-y-8">
            <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
               ESTABLISHED 1986
            </span>
            <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">Spiced Up <span className="text-brand-orange">Heritage</span></h1>
            <p className="text-xl md:text-2xl text-brand-black/60 font-medium max-w-2xl leading-tight uppercase tracking-tight">
              Explore our collection of authentic Indian appetizers, main courses, and desserts. Traditional heritage flavors adapted for modern Canadian life.
            </p>
          </div>
          
          {/* Enhanced Search Box */}
          <div className="relative group w-full lg:w-[450px]">
            <Search size={24} className="absolute left-8 top-1/2 -translate-y-1/2 text-brand-black/20 group-focus-within:text-brand-orange transition-colors" />
            <input 
              type="text" 
              placeholder="SEARCH RECIPES..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-offwhite border-2 border-gray-100 rounded-full py-7 px-20 text-[12px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all shadow-xl placeholder:text-gray-300"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-8 top-1/2 -translate-y-1/2 text-brand-black/20 hover:text-brand-orange transition-colors"
              >
                <X size={24} />
              </button>
            )}
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap gap-4 mb-24">
          {RECIPE_TAGS.map((tag) => (
             <button 
               key={tag} 
               onClick={() => setActiveTag(tag)}
               className={cn(
                 "px-10 py-4 rounded-full border-2 transition-all font-black uppercase text-[11px] tracking-widest flex items-center gap-3",
                 activeTag === tag 
                 ? "bg-brand-orange text-white border-brand-orange shadow-2xl shadow-brand-orange/30" 
                 : "bg-brand-offwhite text-brand-dark border-gray-100 hover:border-brand-orange"
               )}
             >
               {tag}
             </button>
          ))}
        </div>

        {/* Recipes Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe) => (
              <motion.div 
                key={recipe.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="group flex flex-col"
              >
                 <div className="relative aspect-[4/5] rounded-[56px] overflow-hidden mb-10 shadow-2xl bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800";
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    <div className="absolute top-8 left-8 flex items-center gap-3 z-20">
                      <div className="bg-white px-5 py-2.5 rounded-full flex items-center gap-3 shadow-2xl">
                         <Clock size={16} className="text-brand-orange" />
                         <span className="text-[10px] font-black uppercase tracking-widest text-brand-dark">{recipe.cookTime}</span>
                      </div>
                      {recipe.isVegetarian && (
                         <div className="bg-white p-2.5 rounded-full shadow-2xl">
                           <CheckCircle2 size={20} className="text-green-600" />
                         </div>
                      )}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 z-30">
                       <Link href={`/recipes/${recipe.slug}`} className="bg-brand-orange text-white px-10 py-5 rounded-full text-[12px] font-black uppercase tracking-widest flex items-center gap-4 shadow-[0_20px_50px_rgba(255,102,0,0.4)] hover:scale-110 active:scale-95 transition-all">
                          GET RECIPE
                          <MoveRight size={20} />
                       </Link>
                    </div>
                 </div>

                 <div className="space-y-6 px-4">
                    <div className="flex flex-wrap gap-4">
                       {recipe.tags.map(tag => (
                          <span key={tag} className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange">
                            {tag}
                          </span>
                       ))}
                    </div>
                    <h3 className="text-4xl md:text-5xl font-passion uppercase tracking-tighter text-brand-dark leading-[0.9] group-hover:text-brand-orange transition-colors">
                       {recipe.title}
                    </h3>
                    <Link href={`/recipes/${recipe.slug}`} className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-brand-maroon/40 group/link">
                       FULL STORY
                       <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center group-hover/link:bg-brand-orange group-hover/link:text-white transition-all">
                         <MoveRight size={16} />
                       </div>
                    </Link>
                 </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredRecipes.length === 0 && (
          <div className="text-center py-40 space-y-12 bg-brand-offwhite rounded-[64px] border-2 border-dashed border-gray-100 shadow-sm">
             <div className="text-[120px] filter grayscale opacity-20 transform rotate-12 inline-block">🥘</div>
             <div className="space-y-4">
                <h3 className="text-6xl font-passion uppercase tracking-tighter text-brand-dark">No recipes found</h3>
                <p className="text-xl text-gray-400 font-medium uppercase tracking-tight">Try adjusting your filters or search query.</p>
             </div>
             <button 
               onClick={() => {setActiveTag("All"); setSearchQuery("");}}
               className="bg-brand-orange text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-[12px] shadow-2xl hover:scale-110 transition-all"
             >
                VIEW ALL RECIPES
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
