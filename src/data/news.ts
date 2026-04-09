export interface News {
  id: string;
  category: "Latest News" | "Company Updates" | "Product News" | "Summer Refreshments";
  title: string;
  slug: string;
  date: string;
  image: string;
}

export const news: News[] = [
  {
    id: "n1",
    category: "Latest News",
    title: "Our Small Story Wins Big At the Marketing Awards",
    slug: "marketing-awards-win",
    date: "Aug 5, 2025",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "n2",
    category: "Latest News",
    title: "Brar's Expands to Over 500 Retail Locations",
    slug: "retail-expansion",
    date: "Sep 12, 2025",
    image: "https://images.unsplash.com/photo-1574630810313-0974447477c7?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "n3",
    category: "Company Updates",
    title: "Helping More Kiddos Take Their First Steps",
    slug: "charity-update",
    date: "Jul 4, 2025",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "n4",
    category: "Summer Refreshments",
    title: "Cool Down With Brar's Mango Lassi",
    slug: "mango-lassi-summer",
    date: "Jun 1, 2024",
    image: "https://images.unsplash.com/photo-1546173159-315724a9369b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "n5",
    category: "Product News",
    title: "Brar's X Vikas Khanna Collaboration",
    slug: "vikas-khanna-collab",
    date: "Aug 5, 2025",
    image: "https://images.unsplash.com/photo-1567184109191-37a5ea0236a2?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "n6",
    category: "Summer Refreshments",
    title: "The Ultimate Badam Milk Guide",
    slug: "badam-milk-guide",
    date: "Jun 10, 2024",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200",
  }
];
