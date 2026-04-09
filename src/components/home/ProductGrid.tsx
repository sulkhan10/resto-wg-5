"use client";

import { useState, useRef, useEffect } from "react";
import { products, PRODUCT_TYPES } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Splat } from "../common/Decoration";

const CATEGORIES = ["Most Popular", "Samosas", "Desserts", "Snacks", "Dairy"];

function ProductCard({ product }: { product: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      className="group flex flex-col items-center relative w-[320px] md:w-[350px] shrink-0"
    >
      <Link href={`/products/${product.slug}`} className="relative w-full aspect-square mb-12 flex items-center justify-center p-8 md:p-12">
         {/* Adaptive Motif Splat (Enhanced) */}
         <Splat className={cn(
            "absolute inset-0 scale-[1.3] rotate-[-8deg] opacity-20 transition-all duration-[4000ms] group-hover:rotate-[30deg] group-hover:scale-[1.5] group-hover:opacity-30",
            product.isPopular ? "text-brand-orange" : "text-brand-maroon"
         )} />
         
         {/* Premium Glow Effect */}
         <div className="absolute inset-0 bg-brand-orange/5 rounded-full blur-[100px] scale-0 group-hover:scale-100 transition-transform duration-1000" />
         
         <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-contain relative z-20 drop-shadow-[0_45px_100px_rgba(35,31,32,0.5)] transition-transform duration-1000 group-hover:scale-115 group-hover:-translate-y-4"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1200";
            }}
          />
      </Link>

      <div className="text-center space-y-6 px-6 w-full relative z-30">
         <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-orange block mb-2 opacity-60">
            {product.category}
         </span>
         <h3 className="text-4xl md:text-5xl font-passion font-black uppercase tracking-tighter text-[#231F20] leading-[0.8] transition-colors group-hover:text-brand-orange">
            {product.name}
         </h3>
         
         <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 pt-4 opacity-50 group-hover:opacity-100 transition-opacity">
            {product.types.slice(0, 3).map((type: string) => (
              <div key={type} className="flex items-center gap-2">
                 <Check size={12} className="text-brand-orange stroke-[4px]" />
                 <span className="text-[10px] font-bold text-[#231F20] uppercase tracking-widest">{type}</span>
              </div>
            ))}
         </div>
      </div>
    </motion.div>
  );
}

export function ProductGrid() {
  const [filter, setFilter] = useState<string>("Most Popular");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredProducts = products.filter((p) => {
    if (filter === "Most Popular") return p.isPopular;
    return p.category === filter;
  });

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
    <section className="py-16 md:py-40 bg-[#FCFAF8] overflow-hidden relative">
      <div className="container-wide relative z-20">
        
        {/* Massive Background Type (Audit V18 Parity: 120px VEGAN watermark) */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden h-full flex items-center justify-center opacity-[0.05]">
            <div className="flex flex-col items-center">
               <span className="text-[120px] md:text-[120px] font-passion font-black text-[#231F20] leading-none -mb-4">VEGAN</span>
               <span className="text-[120px] md:text-[120px] font-passion font-black text-[#231F20] leading-none mb-4">GLUTEN FREE</span>
               <span className="text-[120px] md:text-[120px] font-passion font-black text-[#231F20] leading-none">DAIRY FREE</span>
            </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-24 relative z-30">
           <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-4 md:pb-0 w-full md:w-auto">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    setFilter(cat);
                    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
                  }}
                  className={cn(
                    "px-6 py-3 rounded-full text-[14px] md:text-[16px] font-bold tracking-tighter transition-all whitespace-nowrap border-2",
                    filter === cat 
                      ? "bg-[#231F20] text-white border-[#231F20]" 
                      : "bg-white text-[#231F20]/40 border-[#231F20]/5 hover:border-[#231F20]/20"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>

           <div className="bg-[#231F20] px-5 py-3 rounded-full flex items-center gap-4 shadow-2xl">
              <button 
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#231F20] hover:scale-110 transition-all disabled:opacity-30"
              >
                <ChevronLeft size={16} strokeWidth={3} />
              </button>
              <button 
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#231F20] hover:scale-110 transition-all disabled:opacity-30"
              >
                <ChevronRight size={16} strokeWidth={3} />
              </button>
           </div>
        </div>

        <div 
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-12 md:gap-20 overflow-x-auto no-scrollbar scroll-smooth relative z-20"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
