"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, Send, ChevronRight, Play } from "lucide-react";
import { Badge, Splat } from "../common/Decoration";
import { cn } from "@/lib/utils";

const INSTAGRAM_POSTS = [
  { id: 1, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800", isVideo: true },
  { id: 2, image: "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?w=800", isVideo: false },
  { id: 3, image: "https://images.unsplash.com/photo-1589113103553-e9671158a74e?w=800", isVideo: true },
  { id: 4, image: "https://images.unsplash.com/photo-1571006682855-666324d06a0a?w=800", isVideo: false }
];

export function SocialNewsletter() {
  return (
    <section className="bg-white overflow-hidden">
      {/* Massive Orange Social Block */}
      <div className="bg-[#FF4900] py-32 md:py-48 relative overflow-hidden flex flex-col items-center text-center px-6">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1600px] opacity-10 pointer-events-none">
            <Splat className="w-full h-full text-white animate-spin-slowest" />
         </div>

         <div className="relative z-10 space-y-12 max-w-[1400px] w-full">
            <h2 className="text-6xl md:text-[140px] font-passion font-black uppercase tracking-[-3px] leading-[0.8] text-[#FCFAF8] mb-12">
               FOLLOW <br />
               @BRARSFOODCULTURE <br />
               FOR MORE
            </h2>
            
            <div className="flex gap-8 justify-center mb-16">
               <a href="#" className="w-16 h-16 rounded-full bg-[#FCFAF8] text-[#FF4900] flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl">
                  <Instagram size={32} strokeWidth={2.5} />
               </a>
               <a href="#" className="w-16 h-16 rounded-full bg-[#FCFAF8] text-[#FF4900] flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl">
                  <Facebook size={32} fill="currentColor" stroke="none" />
               </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 px-12 md:px-0">
               {INSTAGRAM_POSTS.map(post => (
                 <motion.a 
                    key={post.id}
                    href="#"
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="relative aspect-square rounded-[24px] overflow-hidden group shadow-2xl"
                 >
                    <img 
                       src={post.image} 
                       alt="Instagram Post"
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#231F20]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       {post.isVideo ? (
                          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                             <Play size={24} fill="white" className="text-white ml-1" />
                          </div>
                       ) : (
                          <Instagram size={32} className="text-white" strokeWidth={2.5} />
                       )}
                    </div>
                 </motion.a>
               ))}
            </div>
         </div>
      </div>

      {/* Signature Lilac Newsletter Card Cluster */}
      <div className="container-wide py-40">
         <div className="bg-[#C5B4E2] rounded-[48px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-16 shadow-2xl">
            <div className="absolute top-[-50px] right-[-50px] opacity-20 pointer-events-none scale-150">
               <Splat className="w-[500px] h-[500px] text-white animate-spin-slowest" />
            </div>

            <div className="max-w-2xl space-y-8 relative z-10">
               <span className="text-[#231F20] uppercase text-[14px] font-bold tracking-[0.5em] block translate-x-2">Newsletter</span>
               <h3 className="text-6xl md:text-[100px] font-passion font-black uppercase tracking-tighter leading-[0.8] text-[#231F20] group-hover:opacity-70 transition-opacity">
                  SPICE UP <br />
                  YOUR INBOX
               </h3>
               
               <div className="absolute top-0 right-[-140px] hidden lg:block scale-150 transform rotate-12 translate-y-12">
                  <div className="w-40 h-40 rounded-full bg-[#FFB800] flex items-center justify-center p-6 text-center shadow-2xl border-4 border-white/20">
                     <span className="text-[12px] font-bold uppercase tracking-widest text-[#231F20] leading-tight">
                        ONLY THE <br /> GOOD STUFF
                     </span>
                  </div>
               </div>
            </div>

            <form className="w-full max-w-[500px] space-y-12 relative z-10 pt-12 md:pt-0">
               <div className="space-y-2 group">
                  <label className="text-[14px] font-bold uppercase tracking-widest text-[#231F20]/40 transition-colors group-focus-within:text-[#231F20] group-hover:text-[#231F20]/60">FULL NAME*</label>
                  <input 
                    required
                    type="text" 
                    placeholder="ENTER YOUR NAME"
                    className="w-full bg-transparent border-b-4 border-[#231F20]/10 py-6 text-[24px] font-medium text-[#231F20] placeholder:text-[#231F20]/40 focus:outline-none focus:border-[#231F20] transition-all"
                  />
               </div>
               <div className="space-y-2 group">
                  <label className="text-[14px] font-bold uppercase tracking-widest text-[#231F20]/40 transition-colors group-focus-within:text-[#231F20] group-hover:text-[#231F20]/60">EMAIL ADDRESS*</label>
                  <input 
                    required
                    type="email" 
                    placeholder="ENTER YOUR EMAIL"
                    className="w-full bg-transparent border-b-4 border-[#231F20]/10 py-6 text-[24px] font-medium text-[#231F20] placeholder:text-[#231F20]/40 focus:outline-none focus:border-[#231F20] transition-all"
                  />
               </div>
               
               <button className="bg-[#231F20] text-white px-12 py-6 rounded-full font-bold uppercase tracking-[0.2em] text-[14px] flex items-center justify-between group hover:bg-brand-orange transition-all shadow-2xl w-full">
                  Submit
                  <div className="w-10 h-10 rounded-full bg-white text-[#231F20] flex items-center justify-center group-hover:translate-x-2 transition-transform">
                     <ChevronRight size={22} strokeWidth={3} />
                  </div>
               </button>
            </form>
         </div>
      </div>
    </section>
  );
}
