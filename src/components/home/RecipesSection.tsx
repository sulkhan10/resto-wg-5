"use client";

import { useRef, useState, useEffect } from "react";
import { recipes } from "@/data/recipes";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const cardColors = [
  "bg-[#FFC629]", // Yellow
  "bg-[#00A7E1]", // Cyan
  "bg-[#C5B4E2]", // Lilac
  "bg-[#811B48]", // Maroon
];

function RecipeCard({ recipe, colorIndex }: { recipe: any, colorIndex: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={cn(
        "flex-shrink-0 w-[280px] h-[420px] rounded-[32px] overflow-hidden flex flex-col relative group cursor-pointer",
        cardColors[colorIndex % cardColors.length]
      )}
    >
       {/* Hero Image with Scalloped Wavy Bottom Edge */}
       <div className="relative h-[240px] w-full overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          
          {/* Scalloped Mask Overlay (Signature Organic Transition) */}
          <div className="absolute bottom-0 left-0 right-0 h-8 flex overflow-hidden translate-y-[2px]">
             {[...Array(12)].map((_, i) => (
                <div key={i} className={cn("w-8 h-8 rounded-full shrink-0", cardColors[colorIndex % cardColors.length])} />
             ))}
          </div>

          <div className="absolute top-6 right-6">
             <div className="bg-[#F4F4F4] px-4 py-2 rounded-full font-bold text-[#231F20] text-[13px] shadow-xl uppercase tracking-tighter">
                {recipe.cookTime}
             </div>
          </div>
       </div>

       {/* Card Content Area */}
       <div className="flex-1 p-8 flex flex-col justify-between">
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#231F20] flex items-center justify-center">
                   <Check size={12} className="text-white" strokeWidth={4} />
                </div>
                <span className="text-[12px] font-black uppercase tracking-widest text-[#231F20]">Vegetarian</span>
             </div>
             
             <h3 className="text-[32px] font-passion font-black tracking-tighter leading-[0.8] uppercase text-[#231F20] group-hover:opacity-70 transition-opacity">
                {recipe.title}
             </h3>
          </div>

          <div className="flex justify-center pt-8">
             <div className="bg-[#FCFAF8] text-[#231F20] px-8 py-4 rounded-[12px] font-bold tracking-tighter flex items-center gap-4 group-hover:scale-[1.02] shadow-xl transition-all">
                View Recipe
                <div className="w-6 h-6 rounded-full bg-[#231F20] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                   <ChevronRight size={14} strokeWidth={3} />
                </div>
             </div>
          </div>
       </div>
    </motion.div>
  );
}

export function RecipesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const moveBy = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - moveBy : scrollLeft + moveBy;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  return (
    <section className="py-40 bg-[#F9F9F9] overflow-hidden">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-4xl space-y-4">
             <span className="text-brand-orange uppercase text-[12px] font-black tracking-[0.4em] block translate-x-2">
               RECIPES
             </span>
             <h2 className="text-5xl md:text-[140px] font-passion font-black tracking-[-3px] leading-[0.8] uppercase text-[#231F20]">
                FROM OUR <br />
                KITCHEN TO YOURS
             </h2>
          </div>
          <Link href="/recipes" className="hidden lg:flex bg-[#231F20] text-white px-10 py-5 rounded-[12px] font-bold uppercase tracking-widest text-[14px] items-center gap-6 hover:bg-brand-orange transition-all shadow-2xl group w-fit">
             LEARN MORE
             <div className="w-8 h-8 rounded-full bg-white text-[#231F20] flex items-center justify-center group-hover:translate-x-2 transition-transform">
                <ChevronRight size={18} strokeWidth={3} />
             </div>
          </Link>
        </div>

        <div className="relative group">
          <div 
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-10 overflow-x-auto no-scrollbar scroll-smooth px-8 md:px-0"
            style={{ paddingBottom: '40px' }}
          >
            {recipes.map((recipe, index) => (
              <RecipeCard key={recipe.id} recipe={recipe} colorIndex={index} />
            ))}
          </div>

          <div className="flex items-center justify-center mt-12 gap-6 relative">
             <div className="bg-[#231F20] px-6 py-4 rounded-full flex items-center gap-6 shadow-2xl">
                <button 
                  onClick={() => scroll('left')}
                  disabled={!canScrollLeft}
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#231F20] hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100"
                >
                  <ChevronLeft size={20} strokeWidth={3} />
                </button>

                <div className="flex items-center gap-4 px-4">
                   {[...Array(4)].map((_, i) => (
                     <div key={i} className={cn("rounded-full transition-all duration-500", i === 0 ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/20")} />
                   ))}
                </div>

                <button 
                  onClick={() => scroll('right')}
                  disabled={!canScrollRight}
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#231F20] hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100"
                >
                  <ChevronRight size={20} strokeWidth={3} />
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
