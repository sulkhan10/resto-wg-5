"use client";

import { useState, useMemo } from "react";
import { products, CATEGORIES } from "@/data/products";
import Link from "next/link";
import { MoveRight, Search, X, Star as StarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Starburst, Mandala } from "@/components/common/Decoration";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Products");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === "All Products" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-maroon animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 border-b-2 border-brand-maroon/5 pb-16">
          <div className="max-w-3xl space-y-8">
            <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
               ESTABLISHED 1986
            </span>
            <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">Our Range of <span className="text-brand-orange">Delicacies</span></h1>
            <p className="text-xl md:text-2xl text-brand-black/60 font-medium max-w-2xl leading-tight uppercase tracking-tight">
              From creamy dairy to sweet desserts, discover our full range of authentic 100% vegetarian Indian food. Crafted with love in Canada.
            </p>
          </div>
          
          {/* Enhanced Search Box */}
          <div className="relative group w-full lg:w-[450px]">
            <Search size={24} className="absolute left-8 top-1/2 -translate-y-1/2 text-brand-black/20 group-focus-within:text-brand-orange transition-colors" />
            <input 
              type="text" 
              placeholder="SEARCH PRODUCTS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-gray-100 rounded-full py-7 px-20 text-[12px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all shadow-xl placeholder:text-gray-300"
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

        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-24">
          {CATEGORIES.map((cat) => (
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

        {/* Product Grid - Matching High Parity ProductGrid component */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-20 md:gap-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="group flex flex-col"
              >
                <Link href={`/products/${product.slug}`} className="relative w-full aspect-square mb-10 flex items-center justify-center p-12 bg-white rounded-[48px] shadow-lg border border-gray-50 overflow-hidden">
                   {/* Starburst Accent */}
                   <Starburst className="absolute inset-0 scale-[1.3] rotate-[-15deg] transition-transform duration-[2000ms] group-hover:rotate-[165deg] text-brand-orange opacity-[0.08]" />
                   <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   
                   {/* Product Image */}
                   <img 
                     src={product.image} 
                     alt={product.name} 
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800";
                      }}
                     className="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.2)] group-hover:scale-110 transition-transform duration-1000" 
                   />
                   
                   <div className="absolute top-6 left-6 z-20">
                      <span className="bg-brand-orange/10 backdrop-blur-md text-[9px] font-black uppercase py-2 px-4 rounded-full text-brand-orange border border-brand-orange/20">
                         {product.category}
                      </span>
                   </div>
                </Link>

                <div className="px-4 space-y-4">
                   <h3 className="text-3xl md:text-5xl font-passion uppercase tracking-tighter text-brand-dark leading-none group-hover:text-brand-orange transition-colors">
                      {product.name}
                   </h3>
                   <Link href={`/products/${product.slug}`} className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-brand-maroon/40 group/link">
                      VIEW DETAILS
                      <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center group-hover/link:bg-brand-orange group-hover/link:text-white transition-all">
                        <MoveRight size={16} />
                      </div>
                   </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-40 space-y-12 bg-white rounded-[64px] border-2 border-dashed border-gray-100 shadow-sm">
             <div className="text-[120px] filter grayscale opacity-20 transform -rotate-12 inline-block">🍽️</div>
             <div className="space-y-4">
                <h3 className="text-6xl font-passion uppercase tracking-tighter text-brand-dark">Nothing on the menu</h3>
                <p className="text-xl text-gray-400 font-medium uppercase tracking-tight">Try adjusting your filters or search query.</p>
             </div>
             <button 
               onClick={() => {setActiveCategory("All Products"); setSearchQuery("");}}
               className="bg-brand-orange text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-[12px] shadow-2xl hover:scale-110 transition-all"
             >
                SHOW ALL PRODUCTS
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
