"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MoveRight, Star as StarIcon, MessageSquare } from "lucide-react";
import { Mandala, Starburst } from "@/components/common/Decoration";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden font-sans">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 border-b-2 border-brand-maroon/5 pb-16 text-center lg:text-left">
          <div className="max-w-3xl space-y-8">
            <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">
               ESTABLISHED 1986
            </span>
            <h1 className="text-8xl md:text-[140px] font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">Let&apos;s Stay <span className="text-brand-orange italic drop-shadow-sm">Fresh</span></h1>
            <p className="text-xl md:text-2xl text-brand-black/60 font-medium max-w-2xl leading-tight uppercase tracking-tight mx-auto lg:ml-0">
               Whether you have a question about our products, a partnership in mind, or just want to share a family recipe, we&apos;re all ears.
            </p>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="w-40 h-40 animate-spin-slow">
               <Starburst className="w-full h-full text-brand-orange opacity-[0.1]" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange text-center">ALWAYS<br/>HERE</span>
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
           {/* Contact Channels Column */}
           <div className="lg:col-span-5 space-y-12">
              <div className="grid grid-cols-1 gap-10">
                 {[
                   { icon: Mail, title: "EMAIL US", text: ["info@oicfoods.com", "sales@oicfoods.com"] },
                   { icon: Phone, title: "CALL US", text: ["+1.905.502.7277"] },
                   { icon: MapPin, title: "VISIT US", text: ["Ontario Impex of Canada", "190 Statesman Drive, Mississauga, ON L5S 1X7"] }
                 ].map((channel, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: -30 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-xl space-y-8 group hover:shadow-2xl transition-all"
                   >
                      <div className="w-16 h-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all">
                         <channel.icon size={24} />
                      </div>
                      <div className="space-y-4">
                         <h3 className="text-4xl font-passion uppercase tracking-tighter text-brand-dark leading-none">{channel.title}</h3>
                         <div className="space-y-1">
                            {channel.text.map((line, idx) => (
                               <p key={idx} className="text-[12px] font-black uppercase tracking-widest text-brand-maroon/40 leading-relaxed font-sans">{line}</p>
                            ))}
                         </div>
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>

           {/* Contact Form Column - High Fidelity Design */}
           <div className="lg:col-span-7 bg-white p-12 md:p-32 rounded-[80px] shadow-[0_50px_100px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-20 opacity-[0.03]">
                 <Mandala className="w-64 h-64 text-brand-orange" />
              </div>

              <div className="relative z-10 space-y-16">
                 <div className="space-y-6">
                    <h2 className="text-6xl md:text-8xl font-passion uppercase tracking-tighter leading-none text-brand-dark">Spice up <span className="text-brand-orange">the talk</span>.</h2>
                    <p className="text-[12px] font-black uppercase tracking-[0.2em] text-brand-maroon/30 leading-relaxed">Reach out to the Brar&apos;s team directly and we&apos;ll get back to you within 24 business hours.</p>
                 </div>

                 <form className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-black/30">Your Full Name</label>
                          <input 
                            type="text" 
                            className="w-full bg-transparent border-b-2 border-brand-maroon/10 py-5 text-[14px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all placeholder:text-gray-200" 
                            placeholder="NAME HERE..." 
                          />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-black/30">Email Address</label>
                          <input 
                            type="email" 
                            className="w-full bg-transparent border-b-2 border-brand-maroon/10 py-5 text-[14px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all placeholder:text-gray-200" 
                            placeholder="EMAIL HERE..." 
                          />
                       </div>
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-black/30">Your Message</label>
                       <textarea 
                         rows={4} 
                         className="w-full bg-transparent border-b-2 border-brand-maroon/10 py-5 text-[14px] font-black tracking-widest text-brand-dark focus:outline-none focus:border-brand-orange transition-all placeholder:text-gray-200" 
                         placeholder="WHAT'S ON YOUR MIND?..." 
                       />
                    </div>

                    <div className="pt-10">
                       <button className="bg-brand-orange text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[12px] flex items-center gap-8 hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-brand-orange/40 group">
                          SEND MESSAGE
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-orange group-hover:translate-x-2 transition-transform">
                             <MoveRight size={20} />
                          </div>
                       </button>
                    </div>
                 </form>
              </div>
              
              {/* Sparkles */}
           </div>
        </div>
      </div>
    </div>
  );
}
