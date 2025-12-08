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

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  readingTime: number;
  featured?: boolean;
}

export const blogCategories = [
  "All",
  "Lifestyle",
  "Craftsmanship",
  "Trends",
  "Wellness",
  "Travel",
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Art of Minimal Living",
    excerpt: "Discover how less becomes more in our guide to curating a purposeful wardrobe that transcends seasonal trends.",
    content: `In a world saturated with fast fashion and fleeting trends, the art of minimal living offers a refreshing antidote. It's not about deprivation—it's about intention. About choosing pieces that speak to your authentic self and stand the test of time.

The journey to a minimal wardrobe begins with understanding your personal style DNA. What silhouettes make you feel most confident? Which colors resonate with your natural palette? These questions guide you toward a collection that feels both curated and effortless.

Quality over quantity becomes more than a mantra—it's a lifestyle. When you invest in fewer, better pieces, each garment earns its place in your closet. The result? Getting dressed becomes a joy rather than a chore, and your environmental footprint shrinks considerably.

Start with the essentials: a perfectly tailored blazer, crisp cotton shirts, well-fitted trousers, and versatile knits. These foundational pieces mix and match endlessly, creating countless outfits from a streamlined selection. Add statement accessories sparingly—a sculptural earring, an artisanal leather bag—to elevate any look.

The minimal wardrobe isn't about restriction; it's about freedom. Freedom from decision fatigue, from cluttered closets, from the pressure to keep up with every trend. It's about dressing with purpose and living with intention.`,
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
    category: "Lifestyle",
    date: "Dec 5, 2024",
    author: {
      name: "Olivia Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      role: "Creative Director",
    },
    readingTime: 6,
    featured: true,
  },
  {
    id: "2",
    title: "Behind the Craft: Italian Leather",
    excerpt: "A journey through Tuscany's finest tanneries and the artisans who preserve centuries of tradition.",
    content: `The scent of vegetable-tanned leather fills the air as we step into a family-run tannery in the heart of Tuscany. For over five generations, the Benedetti family has perfected the art of leather making, using techniques passed down through centuries.

"Every hide tells a story," explains Marco Benedetti, the current master tanner. His hands, weathered from decades of work, move with practiced precision as he demonstrates the careful process of vegetable tanning—a method that takes months rather than days.

Unlike modern chrome tanning, vegetable tanning uses natural materials like tree bark and plant extracts. The result is leather that develops a rich patina over time, becoming more beautiful with age. It's this slow approach that distinguishes Italian leather from mass-produced alternatives.

The journey from raw hide to finished product involves dozens of steps, each requiring skilled hands and patient attention. From the initial soaking and cleaning to the final polishing and finishing, every stage demands expertise honed over years of practice.

For Luxora, partnering with these artisans means more than sourcing premium materials—it means preserving a cultural heritage. Each bag, each accessory carries within it the dedication of craftspeople who refuse to compromise on quality.

"When someone carries one of our pieces," Marco reflects, "they carry a piece of our history. That responsibility drives us to maintain the standards our ancestors established."`,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    category: "Craftsmanship",
    date: "Dec 3, 2024",
    author: {
      name: "James Morrison",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      role: "Travel Editor",
    },
    readingTime: 8,
  },
  {
    id: "3",
    title: "Summer Palette: Earth Tones",
    excerpt: "Explore our curated selection of natural hues for the season ahead and learn how to style them effortlessly.",
    content: `As the days grow longer and the light softens, our attention turns to the warm, grounding palette of earth tones. This season, we're embracing the full spectrum of nature's neutrals—from sun-bleached sand to rich terracotta, from sage green to warm cognac.

Earth tones offer versatility that transcends trends. They complement every skin tone, pair beautifully with one another, and transition seamlessly from casual daytime looks to refined evening ensembles. They're the ultimate investment colors.

Building an earth-tone wardrobe starts with understanding undertones. Warm earth tones—rust, camel, olive—suit those with golden or peachy complexions. Cooler earth tones—taupe, grey-brown, slate—flatter those with pink or blue undertones. But the beauty of this palette is its forgiving nature; mixing warm and cool creates sophisticated depth.

For summer, we suggest lightweight linen in oatmeal, silk blouses in dusty rose, and cotton trousers in warm sand. Layer with a cognac leather belt or terracotta accessories for a cohesive look that feels effortlessly chic.

The key to mastering earth tones is texture. Mix matte and sheen, rough and smooth, structured and flowing. A crisp linen blazer over a silky camisole, suede loafers with tailored trousers—these contrasts keep the palette interesting and dimensional.`,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    category: "Trends",
    date: "Dec 1, 2024",
    author: {
      name: "Sophie Laurent",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      role: "Fashion Editor",
    },
    readingTime: 5,
  },
  {
    id: "4",
    title: "Morning Rituals: Finding Calm",
    excerpt: "How intentional morning practices can transform your day and elevate your sense of well-being.",
    content: `The first moments of morning set the tone for everything that follows. In our always-connected world, those quiet hours before the day accelerates hold profound power—if we choose to harness them.

A mindful morning ritual doesn't require hours of elaborate practice. It begins with intention: deciding the night before how you want to feel when you wake, then creating conditions that support that vision.

Start simply. Before reaching for your phone, take three deep breaths. Feel your feet on the floor, the air in your lungs, the quiet of early morning. This moment of presence anchors you before the day's demands begin.

Consider incorporating sensory elements that signal calm to your nervous system. The aroma of freshly brewed coffee, the soft texture of quality cotton against skin, the warm glow of natural light—these physical experiences ground us in the present moment.

Movement, however gentle, awakens the body. A few stretches, a brief walk, or simple yoga poses increase blood flow and energy without the jarring effect of intense exercise. The goal is activation, not exhaustion.

Finally, nourish yourself intentionally. A beautiful breakfast, eaten without distraction, becomes a daily celebration of self-care. The vessel matters too—drinking from a handcrafted ceramic mug transforms a routine cup of tea into a moment of appreciation.`,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    category: "Wellness",
    date: "Nov 28, 2024",
    author: {
      name: "Emma Williams",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
      role: "Wellness Editor",
    },
    readingTime: 7,
  },
  {
    id: "5",
    title: "A Weekend in Kyoto",
    excerpt: "Discovering timeless elegance in Japan's ancient capital, where tradition meets contemporary refinement.",
    content: `Kyoto reveals itself slowly. Unlike Tokyo's kinetic energy, this ancient capital rewards patience, offering its treasures to those willing to linger and look closely.

Our journey begins in the Higashiyama district at dawn, before the crowds arrive. Narrow cobblestone streets wind between traditional wooden machiya townhouses, their facades unchanged for centuries. The air is cool, fragrant with incense from nearby temples.

Breakfast at a centuries-old ryokan introduces us to the Japanese aesthetic of restraint. Each dish arrives as a small work of art—seasonal vegetables precisely arranged, miso soup in lacquerware bowls, pickles in colors that echo the garden outside. Less, here, is unmistakably more.

The afternoon leads us to a textile studio where artisans practice yuzen dyeing, a technique perfected over 400 years. Watching the patient application of each color, the careful masking and steaming, we understand why a single kimono can take months to complete. Quality demands time.

Evening finds us in a contemporary kaiseki restaurant where tradition informs but doesn't constrain. Young chefs reinterpret classic techniques with creative precision, presenting courses that honor the past while embracing innovation.

Kyoto teaches what we too often forget: that beauty lives in details, that craftsmanship requires patience, that the most elegant solutions often involve subtraction rather than addition. These lessons travel home with us, informing how we see and what we value.`,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    category: "Travel",
    date: "Nov 25, 2024",
    author: {
      name: "James Morrison",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      role: "Travel Editor",
    },
    readingTime: 9,
    featured: true,
  },
  {
    id: "6",
    title: "The Capsule Home",
    excerpt: "Applying minimalist principles to interior design for spaces that breathe and inspire.",
    content: `Just as a capsule wardrobe distills clothing to essentials, a capsule home focuses on pieces that truly matter—furniture that serves multiple purposes, objects that bring genuine joy, negative space that allows the mind to rest.

The journey toward a minimal home begins with honest assessment. Walk through your space with fresh eyes, asking of each item: Does this serve a function? Does it bring beauty? Does it hold meaningful memory? Items that answer no to all three are candidates for release.

Quality anchors the capsule home. A single exceptional sofa, chosen for comfort and craft, outshines a room full of forgettable furniture. Investment pieces—a solid wood dining table, a sculptural floor lamp, artisanal ceramics—become focal points that define the space.

Color in the capsule home tends toward restraint. Neutral foundations—warm whites, soft greys, natural wood tones—create calm canvases. Color enters through textiles and art, allowing for seasonal refreshment without wholesale change.

The minimal home isn't stark or cold. Texture provides warmth: nubby linen, smooth marble, woven wool, aged leather. Natural materials connect interior spaces to the organic world outside, grounding inhabitants in sensory experience.

Perhaps most importantly, the capsule home includes generous empty space. Room to move, to think, to simply be. In a world of constant stimulation, these visual pauses become profound luxuries.`,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    category: "Lifestyle",
    date: "Nov 22, 2024",
    author: {
      name: "Olivia Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      role: "Creative Director",
    },
    readingTime: 6,
  },
];
