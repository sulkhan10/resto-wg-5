import { news } from "@/data/news";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, MoveRight, Calendar, User, Share2 } from "lucide-react";

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const item = news.find((n) => n.slug === params.slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-brand-offwhite min-h-screen">
      <div className="container-wide max-w-4xl">
        <Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-orange hover:gap-4 transition-all mb-12">
          <ChevronLeft size={16} />
          Back to News
        </Link>
        
        <div className="space-y-12 bg-white p-8 md:p-16 rounded-[48px] shadow-sm border border-gray-100">
           <div className="space-y-6 text-center">
              <span className="text-brand-orange uppercase text-xs font-bold tracking-widest bg-brand-orange/10 px-4 py-1.5 rounded-full inline-block">
                 {item.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-serif leading-tight">
                 {item.title}
              </h1>
              <div className="flex items-center justify-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest pt-4">
                 <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-brand-orange" />
                    <span>{item.date}</span>
                 </div>
                 <div className="flex items-center gap-2 border-l border-gray-200 pl-6">
                    <User size={14} className="text-brand-orange" />
                    <span>Brar&apos;s Editorial</span>
                 </div>
              </div>
           </div>

           <div className="aspect-video relative rounded-[40px] overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
           </div>

           <div className="prose prose-lg prose-orange max-w-none space-y-8 text-gray-600 leading-relaxed font-sans">
              <p className="text-2xl font-serif text-brand-dark italic border-l-4 border-brand-orange pl-8">
                &quot;We are thrilled to share this milestone with our community. It represents our commitment to excellence and tradition.&quot;
              </p>
              <p>
                At Brar&apos;s, we believe that vegetarian food should be celebrated. This latest achievement reflects our ongoing efforts to innovate while staying true to our roots. Our team is constantly working to bring new flavors and healthier options to your table.
              </p>
              <p>
                Stay tuned for more updates as we continue our journey of bringing authentic Indian cuisine to every Canadian home.
              </p>
           </div>
           
           <div className="pt-12 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Share:</span>
                <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
              <Link href="/news" className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 group text-brand-orange">
                All Stories
                <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
