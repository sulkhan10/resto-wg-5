export const CATEGORIES = [
  "Dairy",
  "Desserts",
  "Snacks",
  "Samosas",
  "All Products"
] as const;

export const PRODUCT_TYPES = [
  "Vegan",
  "Gelatin Free",
  "Gluten Free",
  "Dairy Free",
  "Keto Friendly",
  "Halal"
] as const;

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: typeof CATEGORIES[number];
  types: typeof PRODUCT_TYPES[number][];
  image: string;
  description: string;
  isPopular?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Samosas",
    slug: "classic-samosas",
    category: "Samosas",
    types: ["Vegan", "Halal"],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1200",
    description: "Crispy pastry filled with spiced potatoes and peas, a timeless favorite.",
    isPopular: true,
  },
  {
    id: "2",
    name: "Malai Paneer",
    slug: "malai-paneer",
    category: "Dairy",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?auto=format&fit=crop&q=80&w=1200",
    description: "Premium quality fresh cottage cheese made from 100% Canadian milk.",
    isPopular: true,
  },
  {
    id: "3",
    name: "Elaichi Rasmalai",
    slug: "elaichi-rasmalai",
    category: "Desserts",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1589113103553-e9671158a74e?auto=format&fit=crop&q=80&w=1200",
    description: "Soft cottage cheese dumplings soaked in thickened milk flavored with cardamom.",
    isPopular: true,
  },
  {
    id: "4",
    name: "Home-Style Yogurt",
    slug: "home-style-yogurt",
    category: "Dairy",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&q=80&w=1200",
    description: "Thick, creamy, and nutritious yogurt made just like home.",
    isPopular: true,
  },
  {
    id: "5",
    name: "Keto Almond Ghee",
    slug: "keto-almond-ghee",
    category: "Dairy",
    types: ["Keto Friendly", "Dairy Free"],
    image: "https://images.unsplash.com/photo-1508807526345-15e9b5f4ea9a?auto=format&fit=crop&q=80&w=1200",
    description: "A perfect blend of ghee and almonds for your keto journey.",
    isPopular: true,
  },
  {
    id: "6",
    name: "Vegan Vegetable Pakoras",
    slug: "veg-pakoras",
    category: "Snacks",
    types: ["Vegan", "Dairy Free"],
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&q=80&w=1200",
    description: "Crispy vegetable fritters made with chickpea flour.",
    isPopular: true,
  },
  {
    id: "7",
    name: "Paneer Tikka",
    slug: "paneer-tikka",
    category: "Snacks",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=1200",
    description: "Marinated paneer cheese cubes grilled to perfection.",
    isPopular: true,
  },
  {
    id: "8",
    name: "Mango Lassi",
    slug: "mango-lassi",
    category: "Dairy",
    types: ["Gluten Free"],
    image: "https://images.unsplash.com/photo-1571006682855-666324d06a0a?auto=format&fit=crop&q=80&w=1200",
    description: "Refreshing mango and yogurt drink.",
    isPopular: true,
  },
  {
    id: "9",
    name: "Masala Chai",
    slug: "masala-chai",
    category: "Dairy",
    types: ["Gluten Free"],
    image: "https://images.unsplash.com/photo-1571935440343-6c714ae01a1c?auto=format&fit=crop&q=80&w=1200",
    description: "Traditional Indian spiced tea.",
    isPopular: true,
  },
  {
    id: "10",
    name: "Ghee Roasted Makhana",
    slug: "ghee-roasted-makhana",
    category: "Snacks",
    types: ["Keto Friendly", "Halal"],
    image: "https://images.unsplash.com/photo-1630409351241-e90e7f5e434d?auto=format&fit=crop&q=80&w=1200",
    description: "Crunchy fox nuts roasted in pure ghee and spiced.",
    isPopular: true,
  },
  {
    id: "11",
    name: "Shahi Paneer",
    slug: "shahi-paneer",
    category: "Dairy",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=1200",
    description: "Rich and creamy cottage cheese curry with nuts.",
    isPopular: true,
  },
  {
    id: "12",
    name: "Sweet Gulab Jamun",
    slug: "sweet-gulab-jamun",
    category: "Desserts",
    types: ["Gluten Free", "Halal"],
    image: "https://images.unsplash.com/photo-1593707246200-c9f28d84a73a?auto=format&fit=crop&q=80&w=1200",
    description: "Golden milk solid dumplings in rose-scented syrup.",
    isPopular: true,
  }
];
