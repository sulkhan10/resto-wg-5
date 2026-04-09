"use client";

import Link from "next/link";
import { Instagram, Facebook, Send, Twitter, Youtube, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  const footerLinks = {
    "Products": [
      { name: "Samosas", href: "/products/samosas" },
      { name: "Desserts", href: "/products/desserts" },
      { name: "Snacks", href: "/products/snacks" },
      { name: "Dairy", href: "/products/dairy" },
    ],
    "About Us": [
      { name: "Our Story", href: "/about" },
      { name: "Our Kitchen", href: "/kitchen" },
      { name: "Quality", href: "/quality" },
      { name: "Community", href: "/community" },
    ],
    "Help": [
      { name: "Contact Us", href: "/contact" },
      { name: "Where To Buy", href: "/where-to-buy" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Use", href: "/terms" },
    ]
  };

  return (
    <footer className="bg-[#231F20] pt-40 pb-20 overflow-hidden relative">
      <div className="container-wide relative z-10">
        <div className="flex flex-col items-center text-center space-y-12 mb-40">
           <Link href="/" className="text-8xl md:text-[160px] font-passion font-black tracking-tighter text-[#FCFAF8] leading-none">
              BRAR&apos;S<span className="text-brand-orange ml-1 text-4xl">®</span>
           </Link>
           <h4 className="text-4xl md:text-7xl font-serif italic text-white/40 tracking-tighter">
              #VEGETARIANDONEBETTER
           </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 pb-20 border-b border-white/5">
           {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="space-y-10">
                 <h5 className="text-[14px] font-black uppercase tracking-[0.5em] text-[#FCFAF8]">{title}</h5>
                 <ul className="space-y-6">
                    {links.map((link) => (
                       <li key={link.name}>
                          <Link href={link.href} className="text-[18px] md:text-[20px] font-bold text-white/50 hover:text-white transition-colors tracking-tight uppercase font-passion">
                             {link.name}
                          </Link>
                       </li>
                    ))}
                 </ul>
              </div>
           ))}

           <div className="space-y-10">
              <h5 className="text-[14px] font-black uppercase tracking-[0.5em] text-[#FCFAF8]">SUBSCRIBE</h5>
              <div className="space-y-8">
                 <p className="text-[18px] font-bold text-white/40 leading-snug">
                   Join the culture. Get recipes, news, and more in your inbox.
                 </p>
                 <div className="relative">
                    <input 
                      type="email" 
                      placeholder="ENTER EMAIL"
                      className="w-full bg-transparent border-b-2 border-white/10 py-4 text-[18px] font-bold text-white placeholder:text-white/10 focus:outline-none focus:border-brand-orange transition-all"
                    />
                    <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-orange hover:scale-110 transition-transform">
                       <Send size={20} />
                    </button>
                 </div>
                 <div className="flex gap-6">
                    {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                      <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all">
                        <Icon size={18} fill={i === 1 ? "currentColor" : "none"} />
                      </a>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <p className="text-[12px] font-black uppercase tracking-widest text-white/20">
              © 2026 Brar&apos;s Food. All rights reserved.
           </p>
           <div className="flex items-center gap-10">
              <div className="flex gap-3 scale-75 filter grayscale opacity-20">
                 <span className="px-4 py-2 bg-white/20 rounded-sm text-[10px] font-black tracking-widest text-white border border-white/40">B-CORP</span>
                 <span className="px-4 py-2 bg-white/20 rounded-sm text-[10px] font-black tracking-widest text-white border border-white/40">HACCP</span>
              </div>
              <p className="text-[12px] font-black uppercase tracking-widest text-white/20 flex items-center gap-2">
                 Proudly <span className="text-white/40">Canadian</span> Made
              </p>
           </div>
        </div>
      </div>
    </footer>
  );
}
