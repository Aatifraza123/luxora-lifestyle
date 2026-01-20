// Data utility functions to ensure consistent data loading

export const ensureDataLoaded = () => {
  const products = localStorage.getItem("luxora_products");
  const blogPosts = localStorage.getItem("luxora_blog_posts");
  const categories = localStorage.getItem("luxora_categories");

  // If no data exists, load seed data
  if (!products || !blogPosts || !categories) {
    loadSeedData();
  }
};

export const loadSeedData = () => {
  // Load seed products if not exists
  if (!localStorage.getItem("luxora_products")) {
    const seedProducts = [
      {
        id: "1",
        name: "Minimalist Linen Shirt",
        slug: "minimalist-linen-shirt",
        description: "Breathable linen shirt perfect for summer days. Crafted from premium European linen.",
        price: 7120,
        originalPrice: 9600,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
        images: [
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
          "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800"
        ],
        category: "clothing",
        subcategory: "shirts",
        colors: ["White", "Beige", "Navy"],
        sizes: ["S", "M", "L", "XL"],
        details: ["100% European Linen", "Relaxed fit", "Machine washable"],
        stock: 45,
        rating: 4.8,
        reviews: 124,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "2",
        name: "Leather Crossbody Bag",
        slug: "leather-crossbody-bag",
        description: "Handcrafted leather bag with adjustable strap. Made from premium Italian leather.",
        price: 12720,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
        images: [
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
        ],
        category: "accessories",
        subcategory: "bags",
        colors: ["Brown", "Black", "Tan"],
        details: ["Italian leather", "Adjustable strap", "Multiple compartments"],
        stock: 23,
        rating: 4.9,
        reviews: 89,
        isNew: true,
        isTrending: true,
      },
      {
        id: "3",
        name: "Organic Cotton Sweater",
        slug: "organic-cotton-sweater",
        description: "Cozy organic cotton sweater with a modern fit. Perfect for layering.",
        price: 10000,
        originalPrice: 13200,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800",
        images: [
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800",
          "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=800"
        ],
        category: "clothing",
        subcategory: "knitwear",
        colors: ["Cream", "Charcoal", "Sage"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["100% Organic cotton", "Modern fit", "Sustainable production"],
        stock: 32,
        rating: 4.7,
        reviews: 67,
        isNew: true,
        isTrending: true,
      },
      {
        id: "4",
        name: "Ceramic Coffee Mug Set",
        slug: "ceramic-coffee-mug-set",
        description: "Set of 4 handmade ceramic mugs. Each piece is unique with subtle variations.",
        price: 5440,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
        images: [
          "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
        ],
        category: "home-decor",
        subcategory: "tableware",
        colors: ["White", "Grey", "Terracotta"],
        details: ["Handmade ceramic", "Dishwasher safe", "Set of 4", "Microwave safe"],
        stock: 67,
        rating: 4.7,
        reviews: 156,
        isNew: true,
      },
      {
        id: "5",
        name: "Suede Chelsea Boots",
        slug: "suede-chelsea-boots",
        description: "Classic chelsea boots in premium suede. Timeless design meets modern comfort.",
        price: 15120,
        originalPrice: 20000,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
        images: [
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"
        ],
        category: "footwear",
        subcategory: "boots",
        colors: ["Tan", "Black", "Grey"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        details: ["Premium suede", "Leather sole", "Elastic side panels", "Cushioned insole"],
        stock: 34,
        rating: 4.9,
        reviews: 203,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "6",
        name: "Silk Scarf Collection",
        slug: "silk-scarf-collection",
        description: "Luxurious silk scarf with hand-painted botanical prints. A versatile accessory.",
        price: 7600,
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800",
        images: [
          "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800",
          "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800"
        ],
        category: "accessories",
        subcategory: "scarves",
        colors: ["Botanical Green", "Ocean Blue", "Sunset Orange"],
        details: ["100% Silk", "Hand-painted design", "90cm x 90cm", "Dry clean only"],
        stock: 28,
        rating: 4.8,
        reviews: 92,
        isNew: true,
        isTrending: true,
      },
      {
        id: "7",
        name: "Wool Throw Blanket",
        slug: "wool-throw-blanket",
        description: "Cozy merino wool blanket. Perfect for adding warmth and style to any room.",
        price: 10320,
        image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800",
        images: [
          "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800",
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
        ],
        category: "home-decor",
        subcategory: "textiles",
        colors: ["Cream", "Grey", "Navy"],
        details: ["100% Merino wool", "Dry clean only", "Made in Scotland", "150cm x 200cm"],
        stock: 42,
        rating: 4.8,
        reviews: 78,
        isNew: true,
        isLimited: true,
      },
      {
        id: "8",
        name: "Minimalist Watch",
        slug: "minimalist-watch",
        description: "Clean, minimalist watch design with premium materials. Timeless elegance.",
        price: 19600,
        originalPrice: 25600,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
        images: [
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
          "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800"
        ],
        category: "accessories",
        subcategory: "watches",
        colors: ["Silver", "Gold", "Black"],
        details: ["Swiss movement", "Sapphire crystal", "Water resistant", "Leather strap"],
        stock: 15,
        rating: 4.9,
        reviews: 134,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      // Additional Clothing Items
      {
        id: "9",
        name: "Tailored Wool Blazer",
        slug: "tailored-wool-blazer",
        description: "Classic wool blazer with modern tailoring. Perfect for professional and casual wear.",
        price: 18400,
        originalPrice: 24000,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
          "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800"
        ],
        category: "clothing",
        subcategory: "blazers",
        colors: ["Navy", "Charcoal", "Camel"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["100% Wool", "Fully lined", "Two-button closure", "Dry clean only"],
        stock: 18,
        rating: 4.9,
        reviews: 87,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "10",
        name: "High-Waisted Trousers",
        slug: "high-waisted-trousers",
        description: "Elegant high-waisted trousers with a wide leg silhouette. Comfortable and stylish.",
        price: 11200,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
        images: [
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
          "https://images.unsplash.com/photo-1506629905607-d405b7a30db9?w=800"
        ],
        category: "clothing",
        subcategory: "pants",
        colors: ["Black", "Navy", "Olive"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["Viscose blend", "High-waisted", "Wide leg", "Machine washable"],
        stock: 25,
        rating: 4.6,
        reviews: 54,
        isNew: true,
        isTrending: true,
      },
      {
        id: "11",
        name: "Midi Wrap Dress",
        slug: "midi-wrap-dress",
        description: "Elegant wrap dress in flowing fabric. Perfect for both day and evening wear.",
        price: 13600,
        originalPrice: 17600,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        images: [
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
          "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800"
        ],
        category: "clothing",
        subcategory: "dresses",
        colors: ["Floral Print", "Solid Black", "Burgundy"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["Polyester blend", "Wrap style", "3/4 sleeves", "Hand wash"],
        stock: 30,
        rating: 4.8,
        reviews: 92,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "12",
        name: "Cashmere Cardigan",
        slug: "cashmere-cardigan",
        description: "Luxurious cashmere cardigan with button closure. Soft and warm for layering.",
        price: 22400,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
          "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800"
        ],
        category: "clothing",
        subcategory: "knitwear",
        colors: ["Cream", "Grey", "Blush"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["100% Cashmere", "Button closure", "Ribbed cuffs", "Dry clean only"],
        stock: 12,
        rating: 4.9,
        reviews: 76,
        isNew: true,
        isTrending: true,
      },
      {
        id: "13",
        name: "Cotton Oxford Shirt",
        slug: "cotton-oxford-shirt",
        description: "Classic oxford shirt in premium cotton. Timeless design for everyday wear.",
        price: 8800,
        image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800",
        images: [
          "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800",
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800"
        ],
        category: "clothing",
        subcategory: "shirts",
        colors: ["White", "Light Blue", "Pink"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["100% Cotton", "Button-down collar", "Regular fit", "Machine washable"],
        stock: 40,
        rating: 4.7,
        reviews: 128,
        isNew: false,
        isTrending: true,
      },
      {
        id: "14",
        name: "Pleated Midi Skirt",
        slug: "pleated-midi-skirt",
        description: "Elegant pleated skirt with midi length. Perfect for office or casual wear.",
        price: 9600,
        originalPrice: 12800,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d27?w=800",
        images: [
          "https://images.unsplash.com/photo-1583496661160-fb5886a13d27?w=800",
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800"
        ],
        category: "clothing",
        subcategory: "dresses",
        colors: ["Navy", "Black", "Camel"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["Polyester blend", "Pleated design", "Elastic waistband", "Machine washable"],
        stock: 35,
        rating: 4.5,
        reviews: 63,
        isNew: false,
        isSale: true,
      },
      // Additional Accessories
      {
        id: "15",
        name: "Gold Chain Necklace",
        slug: "gold-chain-necklace",
        description: "Delicate gold chain necklace with adjustable length. Perfect for layering.",
        price: 14400,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
        images: [
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800",
          "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800"
        ],
        category: "accessories",
        subcategory: "jewelry",
        colors: ["Gold", "Silver", "Rose Gold"],
        details: ["18k Gold Plated", "Adjustable length", "Hypoallergenic", "Gift box included"],
        stock: 22,
        rating: 4.8,
        reviews: 95,
        isNew: true,
        isTrending: true,
      },
      {
        id: "16",
        name: "Leather Belt",
        slug: "leather-belt",
        description: "Classic leather belt with brass buckle. Handcrafted from premium leather.",
        price: 6400,
        originalPrice: 8000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800"
        ],
        category: "accessories",
        subcategory: "belts",
        colors: ["Brown", "Black", "Tan"],
        sizes: ["S", "M", "L", "XL"],
        details: ["Genuine leather", "Brass buckle", "Handcrafted", "Adjustable"],
        stock: 30,
        rating: 4.6,
        reviews: 78,
        isNew: false,
        isSale: true,
        isTrending: true,
      },
      // Additional Footwear
      {
        id: "17",
        name: "Leather Loafers",
        slug: "leather-loafers",
        description: "Classic leather loafers with penny strap. Comfortable for all-day wear.",
        price: 12800,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800"
        ],
        category: "footwear",
        subcategory: "loafers",
        colors: ["Brown", "Black", "Burgundy"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        details: ["Genuine leather", "Cushioned insole", "Rubber sole", "Penny strap"],
        stock: 28,
        rating: 4.7,
        reviews: 112,
        isNew: true,
        isTrending: true,
      },
      {
        id: "18",
        name: "White Sneakers",
        slug: "white-sneakers",
        description: "Minimalist white sneakers with leather upper. Perfect for casual wear.",
        price: 9600,
        originalPrice: 12000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800"
        ],
        category: "footwear",
        subcategory: "sneakers",
        colors: ["White", "Off-White", "Cream"],
        sizes: ["6", "7", "8", "9", "10", "11", "12"],
        details: ["Leather upper", "Rubber sole", "Cushioned footbed", "Lace-up closure"],
        stock: 45,
        rating: 4.5,
        reviews: 89,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "19",
        name: "Strappy Sandals",
        slug: "strappy-sandals",
        description: "Elegant strappy sandals with block heel. Perfect for summer occasions.",
        price: 8800,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
        images: [
          "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800"
        ],
        category: "footwear",
        subcategory: "sandals",
        colors: ["Nude", "Black", "Tan"],
        sizes: ["6", "7", "8", "9", "10", "11"],
        details: ["Synthetic upper", "Block heel", "Ankle strap", "Cushioned sole"],
        stock: 32,
        rating: 4.4,
        reviews: 67,
        isNew: true,
        isTrending: true,
      },
      {
        id: "20",
        name: "High Heels",
        slug: "high-heels",
        description: "Classic pointed-toe high heels. Elegant design for formal occasions.",
        price: 11200,
        originalPrice: 14400,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
        images: [
          "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800"
        ],
        category: "footwear",
        subcategory: "heels",
        colors: ["Black", "Nude", "Red"],
        sizes: ["6", "7", "8", "9", "10", "11"],
        details: ["Patent leather", "Pointed toe", "Stiletto heel", "Slip-on style"],
        stock: 18,
        rating: 4.6,
        reviews: 54,
        isNew: false,
        isSale: true,
        isTrending: true,
      },
      // Home Decor Items
      {
        id: "21",
        name: "Table Lamp",
        slug: "table-lamp",
        description: "Modern table lamp with brass base and linen shade. Perfect for reading.",
        price: 7200,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
        images: [
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
        ],
        category: "home-decor",
        subcategory: "lighting",
        colors: ["Brass", "Black", "White"],
        details: ["Brass base", "Linen shade", "E27 bulb", "Cord switch"],
        stock: 25,
        rating: 4.7,
        reviews: 83,
        isNew: true,
        isTrending: true,
      },
      {
        id: "22",
        name: "Decorative Vase",
        slug: "decorative-vase",
        description: "Handcrafted ceramic vase with textured finish. Perfect for fresh or dried flowers.",
        price: 4800,
        originalPrice: 6400,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
        images: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
        ],
        category: "home-decor",
        subcategory: "decor",
        colors: ["White", "Terracotta", "Grey"],
        details: ["Handcrafted ceramic", "Textured finish", "Waterproof", "Various sizes"],
        stock: 40,
        rating: 4.5,
        reviews: 92,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "23",
        name: "Dining Plates Set",
        slug: "dining-plates-set",
        description: "Set of 6 ceramic dinner plates with modern design. Dishwasher safe.",
        price: 6400,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
        images: [
          "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
        ],
        category: "home-decor",
        subcategory: "tableware",
        colors: ["White", "Grey", "Navy"],
        details: ["Set of 6", "Ceramic material", "Dishwasher safe", "Modern design"],
        stock: 35,
        rating: 4.6,
        reviews: 76,
        isNew: true,
        isTrending: true,
      },
      {
        id: "24",
        name: "Accent Chair",
        slug: "accent-chair",
        description: "Modern accent chair with velvet upholstery. Perfect for living room or bedroom.",
        price: 24000,
        originalPrice: 32000,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
        images: [
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
        ],
        category: "home-decor",
        subcategory: "furniture",
        colors: ["Navy", "Emerald", "Blush"],
        details: ["Velvet upholstery", "Solid wood legs", "Comfortable seating", "Easy assembly"],
        stock: 8,
        rating: 4.8,
        reviews: 45,
        isNew: true,
        isSale: true,
        isTrending: true,
      }
    ];

    localStorage.setItem("luxora_products", JSON.stringify(seedProducts));
    window.dispatchEvent(new CustomEvent("luxora_products_updated"));
  }

  // Load seed categories if not exists
  if (!localStorage.getItem("luxora_categories")) {
    const seedCategories = [
      {
        id: "clothing",
        name: "Clothing",
        slug: "clothing",
        description: "Premium Fashion",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
      },
      {
        id: "accessories",
        name: "Accessories",
        slug: "accessories", 
        description: "Luxury Details",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
      },
      {
        id: "footwear",
        name: "Footwear",
        slug: "footwear",
        description: "Crafted Steps",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
      },
      {
        id: "home-decor",
        name: "Home Décor",
        slug: "home-decor",
        description: "Living Spaces",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80"
      }
    ];

    localStorage.setItem("luxora_categories", JSON.stringify(seedCategories));
  }

  // Load seed blog posts if not exists
  if (!localStorage.getItem("luxora_blog_posts")) {
    const seedBlogPosts = [
      {
        id: "1",
        title: "The Art of Minimalist Living",
        slug: "art-of-minimalist-living",
        excerpt: "Discover how less can truly be more in your daily life",
        content: "Minimalism is more than just a design aesthetic—it's a way of life. In this comprehensive guide, we explore how embracing minimalism can lead to greater clarity, reduced stress, and a more intentional existence. From decluttering your physical space to simplifying your digital life, we'll show you practical steps to incorporate minimalist principles into every aspect of your daily routine.",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800",
        author: {
          name: "Sarah Chen",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        },
        date: "Jan 15, 2024",
        category: "Lifestyle",
        tags: ["minimalism", "lifestyle", "wellness"],
        readTime: "5 min read",
        readingTime: 5,
        featured: true,
      },
      {
        id: "2",
        title: "Sustainable Fashion Guide 2024",
        slug: "sustainable-fashion-guide-2024",
        excerpt: "Your complete guide to building an eco-friendly wardrobe",
        content: "Sustainable fashion is no longer a trend—it's a necessity. Learn how to build a wardrobe that's both stylish and environmentally conscious. From choosing quality over quantity to supporting ethical brands, discover the principles that will transform your approach to fashion.",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
        author: {
          name: "Emma Wilson",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        },
        date: "Jan 10, 2024",
        category: "Fashion",
        tags: ["sustainability", "fashion", "eco-friendly"],
        readTime: "8 min read",
        readingTime: 8,
      },
      {
        id: "3",
        title: "Creating Your Perfect Home Sanctuary",
        slug: "creating-perfect-home-sanctuary",
        excerpt: "Transform your space into a peaceful retreat",
        content: "Your home should be your sanctuary—a place where you can unwind, recharge, and find peace. Learn how to create spaces that nurture your well-being through thoughtful design, natural elements, and intentional choices.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
        author: {
          name: "Michael Torres",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
        },
        date: "Jan 5, 2024",
        category: "Design",
        tags: ["home", "design", "interior"],
        readTime: "6 min read",
        readingTime: 6,
      },
    ];

    localStorage.setItem("luxora_blog_posts", JSON.stringify(seedBlogPosts));
    window.dispatchEvent(new CustomEvent("luxora_blog_posts_updated"));
  }
};

export const getProductsCount = () => {
  const products = localStorage.getItem("luxora_products");
  return products ? JSON.parse(products).length : 0;
};

export const getBlogPostsCount = () => {
  const blogPosts = localStorage.getItem("luxora_blog_posts");
  return blogPosts ? JSON.parse(blogPosts).length : 0;
};

export const getCategoriesCount = () => {
  const categories = localStorage.getItem("luxora_categories");
  return categories ? JSON.parse(categories).length : 0;
};