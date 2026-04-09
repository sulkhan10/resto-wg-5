export interface Recipe {
  id: string;
  title: string;
  slug: string;
  cookTime: string;
  image: string;
  tags: string[];
  isVegetarian: boolean;
}

export const recipes: Recipe[] = [
  {
    id: "r1",
    title: "Samosa Chaat Cups",
    slug: "samosa-chaat-cups",
    cookTime: "10 min",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1200",
    tags: ["Appetizer", "Tangy"],
    isVegetarian: true,
  },
  {
    id: "r2",
    title: "Mango Rasmalai Milkshake",
    slug: "mango-rasmalai-milkshake",
    cookTime: "15 min",
    image: "https://images.unsplash.com/photo-1546173159-315724a9369b?auto=format&fit=crop&q=80&w=1200",
    tags: ["Dessert", "Fruity"],
    isVegetarian: true,
  },
  {
    id: "r3",
    title: "Protein Dahi Bowl",
    slug: "protein-dahi-bowl",
    cookTime: "5 min",
    image: "https://images.unsplash.com/photo-1481931098730-119879d1de5a?auto=format&fit=crop&q=80&w=1200",
    tags: ["Healthy", "Breakfast"],
    isVegetarian: true,
  },
  {
    id: "r4",
    title: "Grilled Peri Peri Paneer",
    slug: "grilled-peri-peri-paneer",
    cookTime: "20 min",
    image: "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?auto=format&fit=crop&q=80&w=1200",
    tags: ["Spicy", "Main Course"],
    isVegetarian: true,
  },
  {
    id: "r5",
    title: "Loaded Veggie Burger Bowl",
    slug: "loaded-veggie-burger-bowl",
    cookTime: "15 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1200",
    tags: ["Hearty", "Lunch"],
    isVegetarian: true,
  },
  {
    id: "r6",
    title: "Ghee Podi Dosa",
    slug: "ghee-podi-dosa",
    cookTime: "12 min",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=1200",
    tags: ["Traditional", "Savory"],
    isVegetarian: true,
  }
];
