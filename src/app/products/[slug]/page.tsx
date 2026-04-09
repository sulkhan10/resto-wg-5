import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, MoveRight, CheckCircle2, Star as StarIcon } from "lucide-react";
import { Starburst, Mandala } from "@/components/common/Decoration";
import { cn } from "@/lib/utils";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="pt-48 pb-32 bg-brand-offwhite min-h-screen relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <Link href="/products" className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-brand-maroon/40 hover:text-brand-orange transition-all mb-20 group">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:-translate-x-2 transition-transform">
             <ChevronLeft size={20} />
          </div>
          BACK TO PRODUCTS
        </Link>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="relative aspect-square rounded-[80px] overflow-hidden bg-white p-24 shadow-[0_50px_100px_rgba(0,0,0,0.05)] border border-gray-100 flex items-center justify-center group">
             {/* Vibrant Starburst Background */}
             <Starburst className="absolute inset-0 scale-[1.2] rotate-[-15deg] transition-transform duration-[2000ms] group-hover:rotate-[165deg] text-brand-orange opacity-[0.06]" />
             
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img 
               src={product.image} 
               alt={product.name} 
               onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"; }}
               className="w-full h-full object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(35,31,32,0.3)] group-hover:scale-105 transition-transform duration-1000" 
             />
             
             <div className="absolute top-10 left-10 flex flex-col gap-4 z-20">
                {product.types.map(type => (
                   <span key={type} className="bg-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-orange shadow-2xl border border-gray-100">
                      {type}
                   </span>
                ))}
             </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-8">
               <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] block">{product.category}</span>
               <h1 className="text-7xl md:text-9xl font-passion uppercase tracking-tighter leading-[0.8] text-brand-black">{product.name}</h1>
               <p className="text-2xl text-brand-black/60 font-medium leading-tight max-w-xl uppercase tracking-tight">
                 {product.description}
               </p>
            </div>
            
            <div className="space-y-8 pt-12 border-t-2 border-brand-maroon/5">
               <h3 className="text-[12px] font-black uppercase tracking-[0.3em] text-brand-black">Authentic Quality</h3>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    "100% VEGETARIAN",
                    "TRADITIONAL RECIPE",
                    "CANADIAN MADE",
                    "NO ARTIFICIAL PRESERVATIVES"
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-4 group/item">
                       <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover/item:bg-brand-orange group-hover/item:text-white transition-all">
                          <CheckCircle2 size={16} />
                       </div>
                       <span className="text-[11px] font-black uppercase tracking-widest text-brand-dark/70">{benefit}</span>
                    </li>
                  ))}
               </ul>
            </div>

            <div className="pt-10 flex items-center gap-8">
               <Link href="/where-to-buy" className="bg-brand-orange text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[12px] flex items-center gap-8 hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-brand-orange/40 group">
                 FIND IN STORE
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-orange group-hover:translate-x-2 transition-transform">
                    <MoveRight size={20} />
                 </div>
               </Link>
            </div>
          </div>
        </div>

        {/* Related Favorites */}
        <div className="mt-64 relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-1 bg-gradient-to-r from-transparent via-brand-maroon/10 to-transparent" />
           <div className="pt-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                 <div className="space-y-4">
                    <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em] font-sans">Taste More</span>
                    <h2 className="text-6xl font-passion uppercase tracking-tighter text-brand-dark leading-none">Related Favorites</h2>
                 </div>
                 <Link href="/products" className="text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-brand-orange hover:gap-6 transition-all group">
                    VIEW ALL PRODUCTS
                    <MoveRight size={20} className="group-hover:translate-x-2 transition-transform" />
                 </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                 {products.filter(p => p.slug !== product.slug).slice(0, 4).map((p) => (
                   <Link href={`/products/${p.slug}`} key={p.id} className="group">
                     <div className="relative aspect-square overflow-hidden mb-8 bg-white rounded-[40px] p-10 border border-gray-100 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.05)] transition-all duration-700">
                        <Starburst className="absolute inset-0 scale-[1.2] rotate-[-15deg] group-hover:rotate-[45deg] transition-transform duration-[2000ms] text-brand-orange opacity-[0.03]" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800";
                          }}
                          className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-1000" 
                        />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="text-3xl font-passion uppercase tracking-tighter text-brand-dark leading-none group-hover:text-brand-orange transition-colors">{p.name}</h4>
                        <span className="text-[9px] font-black uppercase tracking-widest text-brand-orange">{p.category}</span>
                     </div>
                   </Link>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
