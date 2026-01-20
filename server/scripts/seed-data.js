import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import BlogPost from '../models/BlogPost.js';
import User from '../models/User.js';
import HeroSlide from '../models/HeroSlide.js';

// Load environment variables
dotenv.config();

// Seed data
const seedCategories = [
  {
    name: "Clothing",
    slug: "clothing",
    description: "Premium Fashion",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
  },
  {
    name: "Accessories",
    slug: "accessories", 
    description: "Luxury Details",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
  },
  {
    name: "Footwear",
    slug: "footwear",
    description: "Crafted Steps",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
  },
  {
    name: "Home Décor",
    slug: "home-decor",
    description: "Living Spaces",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80"
  }
];

const seedProducts = [
  {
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
    subcategory: "sweaters",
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
    subcategory: "kitchen",
    colors: ["White", "Grey", "Terracotta"],
    details: ["Handmade ceramic", "Dishwasher safe", "Set of 4", "Microwave safe"],
    stock: 67,
    rating: 4.7,
    reviews: 156,
    isNew: true,
  },
  {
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
  }
];

const seedBlogPosts = [
  {
    title: "The Art of Minimalist Living",
    slug: "art-of-minimalist-living",
    excerpt: "Discover how less can truly be more in your daily life",
    content: "Minimalism is more than just a design aesthetic—it's a way of life. In this comprehensive guide, we explore how embracing minimalism can lead to greater clarity, reduced stress, and a more intentional existence. From decluttering your physical space to simplifying your digital life, we'll show you practical steps to incorporate minimalist principles into every aspect of your daily routine.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    },
    category: "Lifestyle",
    tags: ["minimalism", "lifestyle", "wellness"],
    readTime: "5 min read",
    readingTime: 5,
    featured: true,
  },
  {
    title: "Sustainable Fashion Guide 2024",
    slug: "sustainable-fashion-guide-2024",
    excerpt: "Your complete guide to building an eco-friendly wardrobe",
    content: "Sustainable fashion is no longer a trend—it's a necessity. Learn how to build a wardrobe that's both stylish and environmentally conscious. From choosing quality over quantity to supporting ethical brands, discover the principles that will transform your approach to fashion.",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
    author: {
      name: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    },
    category: "Fashion",
    tags: ["sustainability", "fashion", "eco-friendly"],
    readTime: "8 min read",
    readingTime: 8,
  },
  {
    title: "Creating Your Perfect Home Sanctuary",
    slug: "creating-perfect-home-sanctuary",
    excerpt: "Transform your space into a peaceful retreat",
    content: "Your home should be your sanctuary—a place where you can unwind, recharge, and find peace. Learn how to create spaces that nurture your well-being through thoughtful design, natural elements, and intentional choices.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
    author: {
      name: "Michael Torres",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    },
    category: "Design",
    tags: ["home", "design", "interior"],
    readTime: "6 min read",
    readingTime: 6,
  },
];

const seedUsers = [
  {
    name: "Admin User",
    email: "admin@luxora.com",
    password: "admin123", // Will be hashed by pre-save middleware
    role: "admin"
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await Promise.all([
      Product.deleteMany({}),
      Category.deleteMany({}),
      BlogPost.deleteMany({}),
      User.deleteMany({}),
      HeroSlide.deleteMany({})
    ]);
    console.log('✅ Existing data cleared\n');

    // Seed Categories
    console.log('📂 Seeding categories...');
    await Category.insertMany(seedCategories);
    console.log(`✅ Seeded ${seedCategories.length} categories`);

    // Seed Products
    console.log('📦 Seeding products...');
    await Product.insertMany(seedProducts);
    console.log(`✅ Seeded ${seedProducts.length} products`);

    // Seed Blog Posts
    console.log('📝 Seeding blog posts...');
    await BlogPost.insertMany(seedBlogPosts);
    console.log(`✅ Seeded ${seedBlogPosts.length} blog posts`);

    // Seed Users
    console.log('👥 Seeding users...');
    await User.insertMany(seedUsers);
    console.log(`✅ Seeded ${seedUsers.length} users`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('📊 Seeding Summary:');
    console.log(`   Categories: ${seedCategories.length}`);
    console.log(`   Products: ${seedProducts.length}`);
    console.log(`   Blog Posts: ${seedBlogPosts.length}`);
    console.log(`   Users: ${seedUsers.length}`);
    console.log('\n🔐 Default Admin Login:');
    console.log('   Email: admin@luxora.com');
    console.log('   Password: admin123');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    process.exit(0);
  }
}

// Run seeding
seedDatabase();