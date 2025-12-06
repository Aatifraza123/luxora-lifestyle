export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  category: string;
  subcategory: string;
  description: string;
  details: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  isNew?: boolean;
  isSale?: boolean;
  isTrending?: boolean;
  isLimited?: boolean;
  images: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Minimal Linen Blazer",
    price: 289,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    category: "Clothing",
    subcategory: "Blazers",
    description: "Effortlessly elegant linen blazer with a relaxed silhouette. Perfect for warm-weather layering.",
    details: ["100% Premium Linen", "Relaxed fit", "Two button closure", "Dry clean only"],
    colors: [
      { name: "Sand", hex: "#C4B7A6" },
      { name: "Black", hex: "#0D0D0D" },
      { name: "Ivory", hex: "#FFFFF0" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
  },
  {
    id: "2",
    name: "Cashmere Knit Sweater",
    price: 349,
    originalPrice: 420,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    category: "Clothing",
    subcategory: "Knitwear",
    description: "Luxuriously soft cashmere sweater with a timeless crew neck design.",
    details: ["100% Cashmere", "Regular fit", "Ribbed trim", "Hand wash cold"],
    colors: [
      { name: "Oatmeal", hex: "#D4C4B0" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    isSale: true,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
    ],
  },
  {
    id: "3",
    name: "Artisan Leather Tote",
    price: 445,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1591561954555-607968c989ab?w=600&q=80",
    category: "Accessories",
    subcategory: "Bags",
    description: "Hand-crafted leather tote with minimalist design and exceptional durability.",
    details: ["Full-grain leather", "Suede lining", "Interior zip pocket", "Made in Italy"],
    colors: [
      { name: "Cognac", hex: "#9A463D" },
      { name: "Black", hex: "#0D0D0D" },
    ],
    sizes: ["One Size"],
    isNew: true,
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
      "https://images.unsplash.com/photo-1591561954555-607968c989ab?w=800&q=80",
    ],
  },
  {
    id: "4",
    name: "Sculptural Gold Earrings",
    price: 185,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    category: "Accessories",
    subcategory: "Jewelry",
    description: "Statement earrings with an organic sculptural form. 18k gold plated.",
    details: ["18k gold plating", "Hypoallergenic", "Handcrafted", "Comes with pouch"],
    colors: [{ name: "Gold", hex: "#C9A86A" }],
    sizes: ["One Size"],
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
    ],
  },
  {
    id: "5",
    name: "Ceramic Vase Set",
    price: 195,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&q=80",
    category: "Home",
    subcategory: "Decor",
    description: "Set of three handmade ceramic vases with organic shapes and matte finish.",
    details: ["Handmade ceramic", "Set of 3", "Matte glaze", "Food-safe"],
    colors: [
      { name: "Natural", hex: "#E8DFD0" },
      { name: "Terracotta", hex: "#C2815A" },
    ],
    sizes: ["Set of 3"],
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=80",
      "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=800&q=80",
    ],
  },
  {
    id: "6",
    name: "Suede Loafers",
    price: 325,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80",
    category: "Footwear",
    subcategory: "Loafers",
    description: "Classic suede loafers with modern proportions. Leather sole for everyday elegance.",
    details: ["Italian suede", "Leather sole", "Memory foam insole", "True to size"],
    colors: [
      { name: "Tan", hex: "#C4A77D" },
      { name: "Navy", hex: "#1B2951" },
    ],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    isTrending: true,
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80",
    ],
  },
  {
    id: "7",
    name: "Wide-Leg Trousers",
    price: 185,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    category: "Clothing",
    subcategory: "Pants",
    description: "High-waisted wide-leg trousers with a sophisticated drape.",
    details: ["Wool blend", "High waist", "Side zip", "Dry clean only"],
    colors: [
      { name: "Black", hex: "#0D0D0D" },
      { name: "Cream", hex: "#FFFDD0" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    ],
  },
  {
    id: "8",
    name: "Minimalist Watch",
    price: 395,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    hoverImage: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80",
    category: "Accessories",
    subcategory: "Watches",
    description: "Swiss movement watch with clean dial design and Italian leather strap.",
    details: ["Swiss quartz movement", "Sapphire crystal", "Italian leather", "Water resistant 30m"],
    colors: [
      { name: "Rose Gold", hex: "#B76E79" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    sizes: ["One Size"],
    isLimited: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80",
    ],
  },
];

export const categories = [
  {
    id: "clothing",
    name: "Clothing",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    description: "Timeless essentials",
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80",
    description: "Curated details",
  },
  {
    id: "home",
    name: "Home Décor",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    description: "Elevated living",
  },
  {
    id: "footwear",
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    description: "Step with purpose",
  },
];

export const blogPosts = [
  {
    id: "1",
    title: "The Art of Minimal Living",
    excerpt: "Discover how less becomes more in our guide to curating a purposeful wardrobe.",
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80",
    category: "Lifestyle",
    date: "Dec 5, 2024",
  },
  {
    id: "2",
    title: "Behind the Craft: Italian Leather",
    excerpt: "A journey through Tuscany's finest tanneries and the artisans who preserve tradition.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    category: "Craftsmanship",
    date: "Dec 3, 2024",
  },
  {
    id: "3",
    title: "Summer Palette: Earth Tones",
    excerpt: "Explore our curated selection of natural hues for the season ahead.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
    category: "Trends",
    date: "Dec 1, 2024",
  },
];
