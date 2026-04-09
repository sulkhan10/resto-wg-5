"use client";

import Link from "next/link";
import { MoveRight, ShoppingBag, Search, Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products", href: "/products", hasDropdown: true },
    { name: "Recipes", href: "/recipes" },
    { name: "About Us", href: "/about" },
    { name: "News", href: "/news" },
  ];

  return (
    <>
      <header className="fixed top-6 left-0 right-0 z-50 px-6 pointer-events-none flex justify-center">
        {/* Floating Dark Capsule (Audit V19 - Fixed Dimensions) */}
        <div 
          className={cn(
            "w-full max-w-[1438px] h-[94px] bg-[#231F20]/95 md:bg-[#231F20] rounded-[24px] px-10 flex items-center justify-between shadow-2xl pointer-events-auto transition-all duration-500",
            isScrolled ? "scale-[0.98] shadow-black/40 bg-[#231F20]" : "scale-100"
          )}
        >
          {/* Left: Links & Search */}
          <div className="flex items-center gap-8 flex-[2]">
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((item) => (
                <div key={item.name} className="flex items-center gap-1 group cursor-pointer">
                  <Link 
                    href={item.href}
                    className="text-[16px] font-bold text-[#FCFAF8] tracking-tighter hover:opacity-70 transition-opacity"
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && <ChevronDown size={12} className="text-[#FCFAF8] group-hover:rotate-180 transition-transform" />}
                </div>
              ))}
            </div>
            
            <div className="h-6 w-px bg-white/10 hidden lg:block mx-1" />

            <button 
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex items-center gap-3 text-[#FCFAF8] hover:opacity-70 transition-opacity"
            >
              <span className="text-[16px] font-bold tracking-tighter">Search</span>
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <Search size={14} strokeWidth={2.5} />
              </div>
            </button>

            <button className="text-white hover:text-brand-orange transition-colors lg:hidden">
              <Menu size={28} />
            </button>
          </div>

          <div className="flex justify-center flex-[1]">
              <Link href="/" className="text-3xl md:text-5xl font-passion font-black tracking-tighter text-[#FCFAF8] flex items-center">
                BRAR&apos;S<span className="ml-1 text-[12px] md:text-[14px]">®</span>
              </Link>
          </div>

          {/* Right: Actions Cluster */}
          <div className="flex items-center justify-end gap-4 flex-[2]">
            <Link 
              href="/where-to-buy" 
              className="hidden lg:flex items-center gap-4 bg-[#FCFAF8] text-[#231F20] px-6 py-4 rounded-[12px] text-[16px] font-bold tracking-tighter transition-all hover:scale-[1.02] shadow-xl group border border-[#231F20]/5"
            >
              Find Product
              <div className="w-6 h-6 rounded-full bg-[#231F20] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ChevronRight size={14} strokeWidth={3} />
              </div>
            </Link>

            <Link 
              href="/dining" 
              className="hidden lg:flex items-center gap-4 border border-[#FCFAF8] text-[#FCFAF8] px-6 py-4 rounded-[12px] text-[16px] font-bold tracking-tighter transition-all hover:bg-[#FCFAF8] hover:text-[#231F20] group"
            >
              Dine with Us
              <div className="w-6 h-6 rounded-full border border-[#FCFAF8] flex items-center justify-center group-hover:bg-[#231F20] group-hover:border-transparent transition-all">
                <ChevronRight size={14} strokeWidth={3} className="text-white" />
              </div>
            </Link>

            <button className="relative transition-colors hover:scale-110 ml-4 group">
              <ShoppingBag size={32} className="text-[#FCFAF8]" />
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-brand-orange text-white text-[11px] font-black rounded-full flex items-center justify-center shadow-lg border-2 border-[#231F20]">0</span>
            </button>
          </div>
        </div>
      </header>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#231F20]/98 backdrop-blur-2xl flex items-center justify-center p-8 md:p-24"
          >
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-10 right-10 text-white/30 hover:text-white transition-colors"
            >
              <X size={56} strokeWidth={1} />
            </button>
            
            <div className="w-full max-w-6xl space-y-20">
               <div className="relative">
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="EXPLORE PRODUCTS & RECIPES..." 
                    className="w-full bg-transparent border-b-4 border-white/10 py-12 text-5xl md:text-8xl font-alfa uppercase tracking-tighter text-[#FCFAF8] focus:outline-none focus:border-brand-orange transition-all placeholder:text-[#FCFAF8]/10"
                  />
                  <Search size={64} strokeWidth={1} className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-orange/50" />
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                  <div className="space-y-8">
                     <h4 className="text-[14px] font-black uppercase tracking-[0.4em] text-white/30 border-b border-white/5 pb-4">Most Searched</h4>
                     <div className="flex flex-wrap gap-4">
                        {["MALAI PANEER", "SAMOSAS", "RASMALAI", "GULAB JAMUN", "YOGURT"].map(tag => (
                          <button key={tag} className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-[12px] font-black uppercase tracking-widest text-[#FCFAF8] hover:bg-brand-orange hover:border-brand-orange transition-all">
                            {tag}
                          </button>
                        ))}
                     </div>
                  </div>
                  <div className="space-y-8">
                     <h4 className="text-[14px] font-black uppercase tracking-[0.4em] text-white/30 border-b border-white/5 pb-4">Latest Kitchen Updates</h4>
                     <ul className="space-y-6">
                        {["Our Product News", "Chef's Special Recipes", "The Brar's Story"].map(item => (
                          <li key={item}>
                             <Link href="#" className="text-4xl font-black uppercase tracking-tighter text-[#FCFAF8] hover:text-brand-orange transition-colors flex items-center justify-between group font-sans">
                                {item}
                                <MoveRight size={32} className="group-hover:translate-x-3 transition-transform opacity-0 group-hover:opacity-100" />
                             </Link>
                          </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
