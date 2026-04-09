"use client";

import { HeroSlider } from "@/components/home/HeroSlider";
import { Marquee } from "@/components/home/Marquee";
import { ProductGrid } from "@/components/home/ProductGrid";
import { RecipesSection } from "@/components/home/RecipesSection";
import { NewsSection } from "@/components/home/NewsSection";
import { SocialNewsletter } from "@/components/home/SocialNewsletter";
import { ValuesSection } from "@/components/home/ValuesSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <HeroSlider />

      {/* 2. Ticker #1 (Purple) - Brand Statement */}
      <Marquee 
        text="GELATIN FREE   •   VEGETARIAN   •   EGG FREE   •   HALAL   •   GLUTEN FREE" 
        bgColor="bg-[#C5B4E3]" 
        textColor="text-[#231F20]" 
      />

      {/* 3. Product Selection - Horizontal Scroll */}
      <ProductGrid />

      {/* 4. Ticker #2 (Black) - Dietary Features */}
      <Marquee 
        text="PRESERVATIVE FREE   •   NON GMO   •   TRADITIONAL RECIPES   •   PURE DAIRY" 
        bgColor="bg-[#231F20]" 
        textColor="text-white" 
        fontWeight="font-bold"
      />

      {/* 5. Rooted in Tradition (Values & Heritage) */}
      <ValuesSection />

      {/* 6. Recipes Section */}
      <RecipesSection />

      {/* 7. The World of Brar's (News) */}
      <NewsSection />

      {/* 8. Social Follow & Newsletter */}
      <SocialNewsletter />
    </div>
  );
}
