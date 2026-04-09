import { recipes } from "@/data/recipes";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, MoveRight, Clock, Users, CheckCircle2, Star as StarIcon } from "lucide-react";
import { Mandala } from "@/components/common/Decoration";
import { cn } from "@/lib/utils";

export default function RecipeDetailPage({ params }: { params: { slug: string } }) {
  const recipe = recipes.find((r) => r.slug === params.slug);

  if (!recipe) {
    notFound();
  }

  return (
    <div className="pt-48 pb-32 bg-white min-h-screen relative overflow-hidden font-sans">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[1200px] h-[1200px] opacity-[0.03] pointer-events-none translate-x-1/2 -translate-y-1/4">
        <Mandala className="w-full h-full text-brand-orange animate-spin-slowest" />
      </div>

      <div className="container-wide relative z-10">
        <Link href="/recipes" className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-brand-maroon/40 hover:text-brand-orange transition-all mb-20 group">
          <div className="w-10 h-10 rounded-full bg-brand-offwhite flex items-center justify-center shadow-lg group-hover:-translate-x-2 transition-transform">
             <ChevronLeft size={20} />
          </div>
          BACK TO RECIPES
        </Link>

        {/* Recipe Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">
          {/* Image Column */}
          <div className="relative group">
             <div className="aspect-[4/5] rounded-[80px] overflow-hidden shadow-2xl relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={recipe.image} 
                  alt={recipe.title} 
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Floating Tags */}
                <div className="absolute top-10 left-10 flex flex-col gap-4">
                  <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl">
                     <Clock size={16} className="text-brand-orange" />
                     <span className="text-[11px] font-black uppercase tracking-widest text-brand-dark">{recipe.cookTime}</span>
                  </div>
                  {recipe.isVegetarian && (
                     <div className="bg-white/95 backdrop-blur-md p-3 rounded-full shadow-2xl">
                        <CheckCircle2 size={24} className="text-green-600" />
                     </div>
                  )}
                </div>
             </div>
             
             {/* Sparkles */}
          </div>

          {/* Details Column */}
          <div className="space-y-12 py-10">
            <div className="space-y-6">
               <div className="flex flex-wrap gap-4">
                  {recipe.tags.map(tag => (
                    <span key={tag} className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-orange">
                      {tag}
                    </span>
                  ))}
               </div>
               <h1 className="text-7xl md:text-9xl font-passion uppercase tracking-tighter leading-[0.85] text-brand-black">{recipe.title}</h1>
               <div className="flex items-center gap-12 pt-6">
                  <div className="flex items-center gap-3">
                     <Users size={20} className="text-brand-maroon/20" />
                     <span className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40">SERVES 4-6 GUESTS</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <CheckCircle2 size={20} className="text-brand-maroon/20" />
                     <span className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40">100% VEGETARIAN</span>
                  </div>
               </div>
            </div>

            <div className="bg-brand-offwhite p-12 md:p-16 rounded-[64px] border border-gray-100 shadow-xl space-y-12">
               <div className="space-y-8">
                  <h3 className="text-3xl font-passion uppercase tracking-tighter text-brand-dark">The Heritage Story</h3>
                  <p className="text-lg md:text-xl text-brand-black/60 font-medium leading-relaxed uppercase tracking-tight">
                    This cherished recipe has been passed down through our family for generations. Using our signature Brar&apos;s products, it brings the authentic flavors of India straight to your kitchen table with a modern Canadian twist.
                  </p>
               </div>
               
               <div className="space-y-12">
                  <h3 className="text-3xl font-passion uppercase tracking-tighter text-brand-dark">Ingredients</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                     {[
                       "2 Packs of Brar's Original Samosas",
                       "1 Cup Fresh Creamy Yogurt",
                       "1/2 Cup Mint Chutney",
                       "1/4 Cup Tamarind Glaze",
                       "Freshly chopped cilantro",
                       "Chafe signature spices"
                     ].map((ing, i) => (
                       <li key={i} className="flex items-center gap-4 group/ing">
                          <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover/ing:bg-brand-orange group-hover/ing:text-white transition-all">
                             <div className="w-1.5 h-1.5 rounded-full bg-currentColor" />
                          </div>
                          <span className="text-[11px] font-black uppercase tracking-widest text-brand-dark/70 hover:text-brand-orange transition-colors">{ing}</span>
                       </li>
                     ))}
                  </ul>
               </div>
            </div>

            <div className="pt-6">
               <button className="bg-brand-orange text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-[12px] flex items-center gap-8 hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-brand-orange/40 group">
                 SAVE TO RECIPES
                 <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-orange group-hover:translate-x-2 transition-transform">
                    <MoveRight size={20} />
                 </div>
               </button>
            </div>
          </div>
        </div>

        {/* Cooking Method - High Impact Header Style */}
        <div className="bg-brand-dark text-white p-12 md:p-32 rounded-[80px] shadow-[0_50px_100px_rgba(0,0,0,0.3)] relative overflow-hidden">
           <div className="absolute top-0 right-0 p-20 opacity-10">
              <Mandala className="w-64 h-64 text-white" />
           </div>
           
           <div className="relative z-10 max-w-4xl mx-auto space-y-24">
              <h2 className="text-6xl md:text-8xl font-passion uppercase tracking-tighter leading-none text-center">Mastering the <span className="text-brand-orange">Traditional</span> Way</h2>
              
              <div className="space-y-20">
                 {[
                   { step: "01", title: "PREPARE YOUR BASICS", text: "Thaw your Brar's product to room temperature for perfect crispy texture." },
                   { step: "02", title: "THE SPICE BALANCE", text: "Slowly simmer the base ingredients to unlock the heritage aromas." },
                   { step: "03", title: "GOLDEN PERFECTION", text: "Cook until the crust achieves the signature Brar's deep amber hue." },
                   { step: "04", title: "SERVE & CELEBRATE", text: "Garnish generously with fresh cilantro and share with those you love." }
                 ].map((item, idx) => (
                   <div key={idx} className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-12 group">
                      <div className="text-6xl md:text-8xl font-passion text-brand-orange opacity-40 group-hover:opacity-100 transition-opacity leading-none">{item.step}</div>
                      <div className="space-y-6 pt-2">
                         <h4 className="text-3xl md:text-4xl font-passion uppercase tracking-tighter leading-none">{item.title}</h4>
                         <p className="text-xl md:text-2xl text-white/50 group-hover:text-white transition-colors font-medium leading-tight uppercase tracking-tight">{item.text}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Related Recipes */}
        <div className="mt-40 pt-24 border-t-2 border-brand-maroon/5 flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
           <div className="space-y-4">
              <span className="text-brand-orange uppercase text-xs font-black tracking-[0.4em]">Cook More</span>
              <h2 className="text-6xl font-passion uppercase tracking-tighter text-brand-dark leading-none">Heritage Favourites</h2>
           </div>
           <Link href="/recipes" className="text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-brand-orange hover:gap-6 transition-all group">
              VIEW ALL RECIPES
              <MoveRight size={20} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {recipes.filter(r => r.slug !== recipe.slug).slice(0, 3).map((r) => (
            <Link href={`/recipes/${r.slug}`} key={r.id} className="group flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[40px] mb-8 shadow-xl bg-gray-100">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img
                   src={r.image}
                   alt={r.title}
                   onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"; }}
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                 />
                 <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-3 px-4">
                 <h4 className="text-3xl md:text-4xl font-passion uppercase tracking-tighter text-brand-dark leading-none group-hover:text-brand-orange transition-colors">{r.title}</h4>
                 <div className="flex gap-4">
                    {r.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-brand-orange">{tag}</span>
                    ))}
                 </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
