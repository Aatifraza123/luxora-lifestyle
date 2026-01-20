import { Link } from "react-router-dom";
import { Package, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/hooks/use-products";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { heroSlidesApi } from "@/lib/api";
import { 
  fadeInUp, 
  staggerContainer, 
  slideInUp, 
  scaleUp
} from "@/lib/animations";
import limitedEditionImage from "@/assets/limited-edition.jpg";

const Index = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const { products } = useProducts();
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  
  const newArrivals = products.filter((p) => p.isNew);
  const trendingProducts = products.filter((p) => p.isTrending);

  // Customer reviews data
  const customerReviews = [
    {
      id: 1,
      rating: 5,
      review: "Absolutely love my new linen shirt! The quality is exceptional and the fit is perfect. Luxora has become my go-to for premium fashion.",
      name: "Priya Sharma",
      location: "Mumbai",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 2,
      rating: 5,
      review: "The leather bag exceeded my expectations. Beautiful craftsmanship and attention to detail. Fast shipping and excellent customer service!",
      name: "Arjun Patel",
      location: "Delhi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 3,
      rating: 5,
      review: "Luxora's home décor pieces transformed my living space. The ceramic mugs are not just beautiful but also functional. Highly recommended!",
      name: "Kavya Singh",
      location: "Bangalore",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 4,
      rating: 5,
      review: "The organic cotton sweater is incredibly soft and comfortable. Perfect for the weather and the sustainable approach is commendable.",
      name: "Rohit Gupta",
      location: "Pune",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 5,
      rating: 5,
      review: "Amazing quality footwear! The chelsea boots are stylish and comfortable. Worth every penny. Will definitely shop again.",
      name: "Sneha Reddy",
      location: "Hyderabad",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 6,
      rating: 5,
      review: "The silk scarf collection is absolutely gorgeous. The hand-painted designs are unique and the quality is top-notch.",
      name: "Ananya Joshi",
      location: "Jaipur",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face"
    }
  ];

  // Scroll animation hooks
  const categoriesAnimation = useScrollAnimation(0.1);
  const newArrivalsAnimation = useScrollAnimation(0.1);
  const limitedEditionAnimation = useScrollAnimation(0.1);
  const trendingAnimation = useScrollAnimation(0.1);
  const blogAnimation = useScrollAnimation(0.1);

  useEffect(() => {
    // Load hero slides from API
    const loadHeroSlides = async () => {
      try {
        const slides = await heroSlidesApi.getAll();
        setHeroSlides(slides);
      } catch (error) {
        console.error('Failed to load hero slides:', error);
        setHeroSlides([]);
      }
    };

    loadHeroSlides();

    const storedPosts = localStorage.getItem("luxora_blog_posts");
    const storedCategories = localStorage.getItem("luxora_categories");
    const storedProducts = localStorage.getItem("luxora_products");
    
    if (storedPosts) setBlogPosts(JSON.parse(storedPosts));
    
    if (storedCategories) {
      setCategories(JSON.parse(storedCategories));
    } else {
      // Seed categories data if not exists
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
      setCategories(seedCategories);
      localStorage.setItem("luxora_categories", JSON.stringify(seedCategories));
    }

    // Auto-add seed products if none exist
    if (!storedProducts) {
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
          subcategory: "kitchen",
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
        }
      ];

      localStorage.setItem("luxora_products", JSON.stringify(seedProducts));
    
    // Dispatch custom event to notify components of data update
    window.dispatchEvent(new CustomEvent("luxora_products_updated"));
    }

    // Auto-add seed blog posts if none exist
    if (!storedPosts) {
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

      setBlogPosts(seedBlogPosts);
      localStorage.setItem("luxora_blog_posts", JSON.stringify(seedBlogPosts));
    }
  }, []);

  // Auto-rotate customer reviews
  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % customerReviews.length);
    }, 5000); // Change review every 5 seconds
    return () => clearInterval(reviewTimer);
  }, [customerReviews.length]);

  // Auto-rotate hero slides
  useEffect(() => {
    if (heroSlides.length > 0) {
      const heroTimer = setInterval(() => {
        setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
      }, 6000); // Change slide every 6 seconds
      return () => clearInterval(heroTimer);
    }
  }, [heroSlides.length]);

  return (
    <Layout>
      {/* Hero Section */}
      {heroSlides.length > 0 ? (
        <section className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-screen min-h-[500px] overflow-hidden bg-primary">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentHeroSlide}
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0 bg-primary"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ 
                  backgroundImage: `url(${heroSlides[currentHeroSlide]?.image})`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
              </div>

              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-4 sm:px-6">
                  <div className="max-w-xl lg:max-w-2xl">
                    {/* Hero Text Content */}
                    <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 sm:mb-4">
                      {heroSlides[currentHeroSlide]?.subtitle || "Luxury Collection"}
                    </p>
                    
                    <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-primary-foreground leading-tight mb-4 sm:mb-6">
                      {heroSlides[currentHeroSlide]?.title || "Discover Luxury"}
                    </h1>

                    {heroSlides[currentHeroSlide]?.description && (
                      <p className="text-sm sm:text-base lg:text-lg text-primary-foreground/80 mb-6 sm:mb-8 leading-relaxed max-w-lg">
                        {heroSlides[currentHeroSlide]?.description}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6">
                      <Button 
                        variant="gold" 
                        size="lg" 
                        className="bg-gold hover:bg-gold/90 text-primary border-gold hover:border-gold/90 font-semibold px-6 sm:px-8 lg:px-12 py-3 sm:py-4 text-sm sm:text-base lg:text-lg w-full sm:w-auto sm:min-w-[180px] lg:min-w-[200px] transition-all duration-300"
                        asChild
                      >
                        <Link to={heroSlides[currentHeroSlide]?.buttonLink || "/new-arrivals"}>
                          {heroSlides[currentHeroSlide]?.buttonText || "Explore Collection"}
                        </Link>
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="lg" 
                        className="bg-primary-foreground/10 backdrop-blur-md border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold px-6 sm:px-8 lg:px-12 py-3 sm:py-4 text-sm sm:text-base lg:text-lg w-full sm:w-auto sm:min-w-[180px] lg:min-w-[200px] transition-all duration-300"
                        asChild
                      >
                        <Link to="/about">
                          Our Story
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          {heroSlides.length > 1 && (
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
              {heroSlides.map((_, index) => (
                <button
                  key={`hero-indicator-${index}`}
                  onClick={() => setCurrentHeroSlide(index)}
                  className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
                    currentHeroSlide === index 
                      ? "bg-gold scale-110" 
                      : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 sm:bottom-16 left-1/2 transform -translate-x-1/2 text-primary-foreground/60 hidden sm:block">
            <div className="flex flex-col items-center gap-2">
              <div className="w-px h-6 sm:h-8 bg-primary-foreground/40" />
              <span className="text-xs tracking-wide">Scroll</span>
            </div>
          </div>
        </section>
      ) : (
        // Fallback hero if no slides
        <section className="relative h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-screen min-h-[500px] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary/20 to-transparent" />
          </div>

          <div className="relative h-full flex items-end pb-16 sm:pb-20">
            <div className="container mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Button 
                  variant="gold" 
                  size="lg" 
                  className="bg-gold hover:bg-gold/90 text-primary font-semibold px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base lg:text-lg min-w-[180px] sm:min-w-[200px] transition-all duration-300"
                  asChild
                >
                  <Link to="/new-arrivals">Explore Products</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Categories */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background" ref={categoriesAnimation.ref}>
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            animate={categoriesAnimation.controls}
            variants={staggerContainer}
            className="text-center mb-12 sm:mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3"
            >
              Explore
            </motion.p>
            <motion.h2
              variants={slideInUp}
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground"
            >
              Shop by Category
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            animate={categoriesAnimation.controls}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
          >
            {categories.map((category, index) => (
              <motion.div key={category.id} variants={scaleUp}>
                <AnimatedCard variant="glow" className="group relative overflow-hidden bg-secondary aspect-[3/4] block">
                  <Link to={`/${category.id}`}>
                    <motion.img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 text-primary-foreground">
                      <motion.p 
                        className="text-[10px] sm:text-xs tracking-widest uppercase opacity-70 mb-1"
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                      >
                        {category.description}
                      </motion.p>
                      <motion.h3 
                        className="font-serif text-base sm:text-lg lg:text-xl xl:text-2xl"
                        initial={{ y: 0 }}
                        whileHover={{ y: -2 }}
                      >
                        {category.name}
                      </motion.h3>
                      <motion.div 
                        className="mt-2 sm:mt-3 lg:mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                      >
                        <span className="text-xs sm:text-sm tracking-wide">Explore</span>
                        <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </motion.div>
                    </div>
                  </Link>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Brand Values/Why Choose Us */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12 sm:mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3"
            >
              Why Choose Luxora
            </motion.p>
            <motion.h2
              variants={slideInUp}
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground"
            >
              Crafted with Care
            </motion.h2>
          </motion.div>
          
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            <motion.div variants={fadeInUp} className="text-center group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">Free Shipping</h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Complimentary shipping on all orders above ₹2,500. Fast and secure delivery to your doorstep.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">Quality Guarantee</h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Premium materials and expert craftsmanship. 30-day return policy for your peace of mind.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">24/7 Support</h3>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                Dedicated customer service team ready to assist you anytime. Your satisfaction is our priority.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Limited Edition Drop */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-lg">
            <div className="relative aspect-square lg:aspect-auto overflow-hidden order-2 lg:order-1">
              <img
                src={limitedEditionImage}
                alt="Limited Edition Collection"
                className="w-full h-full object-cover hover-zoom"
                loading="lazy"
              />
            </div>
            <div className="bg-primary text-primary-foreground p-6 sm:p-8 lg:p-12 xl:p-20 flex flex-col justify-center order-1 lg:order-2">
              <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 sm:mb-4">
                Limited Edition
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 sm:mb-6">
                The Artisan
                <br />
                <span className="italic">Collection</span>
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-6 sm:mb-8 max-w-md text-sm sm:text-base">
                Hand-crafted pieces celebrating the art of slow fashion.
                Limited quantities, timeless design, exceptional quality.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12">
                <Button variant="gold" size="lg" className="text-sm sm:text-base" asChild>
                  <Link to="/new-arrivals">
                    Explore Collection
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 sm:gap-8">
                <div>
                  <p className="text-2xl sm:text-3xl font-serif">48</p>
                  <p className="text-xs sm:text-sm text-primary-foreground/60">
                    Pieces Left
                  </p>
                </div>
                <div className="w-px h-8 sm:h-12 bg-primary-foreground/20" />
                <div>
                  <p className="text-2xl sm:text-3xl font-serif">12</p>
                  <p className="text-xs sm:text-sm text-primary-foreground/60">
                    Days Remaining
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Grid */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
              Most Loved
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground">
              Trending Now
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {products.slice(0, 8).map((product, index) => (
              <div
                key={product._id || product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-12">
            <Button variant="goldOutline" size="lg" className="text-sm sm:text-base" asChild>
              <Link to="/new-arrivals">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Arrivals Hero Section */}
      {newArrivals.length > 0 ? (
        <section className="relative h-[70vh] sm:h-[80vh] lg:h-[90vh] min-h-[500px] overflow-hidden bg-primary">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentHeroSlide}
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0 bg-primary"
            >
              {/* Background Image */}
              <motion.div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ 
                  backgroundImage: `url(${newArrivals[currentHeroSlide]?.image})`,
                }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/50 to-transparent" />
              </motion.div>

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container mx-auto px-4 sm:px-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center h-full">
                    {/* Left Content */}
                    <motion.div
                      initial={{ opacity: 0, x: -60, y: 20 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ 
                        duration: 1, 
                        delay: 0.2,
                        ease: "easeOut"
                      }}
                      className="text-primary-foreground"
                    >
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.3,
                          ease: "easeOut"
                        }}
                        className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 sm:mb-4"
                      >
                        Just In
                      </motion.p>
                      
                      <motion.h1 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 1, 
                          delay: 0.4,
                          ease: "easeOut"
                        }}
                        className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6"
                      >
                        New Arrivals
                      </motion.h1>

                      <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.5,
                          ease: "easeOut"
                        }}
                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium mb-3 sm:mb-4"
                      >
                        {newArrivals[currentHeroSlide]?.name}
                      </motion.h2>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.6,
                          ease: "easeOut"
                        }}
                        className="text-lg md:text-xl text-primary-foreground/80 mb-6 max-w-md leading-relaxed"
                      >
                        {newArrivals[currentHeroSlide]?.description}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 0.7,
                          ease: "easeOut"
                        }}
                        className="mb-8"
                      >
                        <motion.div 
                          className="flex items-baseline gap-4 mb-4"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            duration: 0.8, 
                            delay: 0.8,
                            ease: "easeOut"
                          }}
                        >
                          <span className="text-3xl md:text-4xl lg:text-5xl font-serif">
                            ₹{newArrivals[currentHeroSlide]?.price?.toLocaleString('en-IN')}
                          </span>
                          {newArrivals[currentHeroSlide]?.originalPrice && (
                            <span className="text-xl text-primary-foreground/60 line-through">
                              ₹{newArrivals[currentHeroSlide]?.originalPrice?.toLocaleString('en-IN')}
                            </span>
                          )}
                        </motion.div>
                        
                        {newArrivals[currentHeroSlide]?.colors && (
                          <motion.div 
                            className="flex items-center gap-2 mb-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ 
                              duration: 0.8, 
                              delay: 0.9,
                              ease: "easeOut"
                            }}
                          >
                            <span className="text-base text-primary-foreground/70">Colors:</span>
                            <span className="text-base">{newArrivals[currentHeroSlide]?.colors?.join(', ')}</span>
                          </motion.div>
                        )}
                        
                        {newArrivals[currentHeroSlide]?.sizes && newArrivals[currentHeroSlide]?.sizes?.length > 0 && (
                          <motion.div 
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ 
                              duration: 0.8, 
                              delay: 1,
                              ease: "easeOut"
                            }}
                          >
                            <span className="text-base text-primary-foreground/70">Sizes:</span>
                            <span className="text-base">{newArrivals[currentHeroSlide]?.sizes?.join(', ')}</span>
                          </motion.div>
                        )}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 1.1,
                          ease: "easeOut"
                        }}
                        className="flex flex-wrap gap-4"
                      >
                        <motion.div
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Button 
                            variant="gold" 
                            size="lg" 
                            className="bg-gold hover:bg-gold/90 text-primary border-gold hover:border-gold/90 font-medium px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300"
                            asChild
                          >
                            <Link to={`/product/${newArrivals[currentHeroSlide]?.slug || newArrivals[currentHeroSlide]?._id}`}>
                              Shop Now
                            </Link>
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Button 
                            variant="outline" 
                            size="lg" 
                            className="bg-primary-foreground/10 backdrop-blur-md border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-medium px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300"
                            asChild
                          >
                            <Link to="/new-arrivals">
                              View All
                            </Link>
                          </Button>
                        </motion.div>
                      </motion.div>
                    </motion.div>

                    {/* Right Content - Product Showcase */}
                    <motion.div
                      initial={{ opacity: 0, x: 60, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ 
                        duration: 1, 
                        delay: 0.3,
                        ease: "easeOut"
                      }}
                      className="hidden lg:block"
                    >
                      <motion.div 
                        className="bg-background/10 backdrop-blur-md border border-primary-foreground/20 rounded-2xl p-6 max-w-sm ml-auto"
                        whileHover={{ 
                          scale: 1.02, 
                          y: -8,
                          boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      >
                        <motion.div 
                          className="aspect-square mb-4 overflow-hidden rounded-xl"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.5 }}
                        >
                          <motion.img
                            src={newArrivals[currentHeroSlide]?.image}
                            alt={newArrivals[currentHeroSlide]?.name}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.08 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                          />
                        </motion.div>
                        
                        <motion.div 
                          className="text-center"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ 
                            duration: 0.8, 
                            delay: 0.5,
                            ease: "easeOut"
                          }}
                        >
                          <h3 className="font-serif text-lg text-primary-foreground mb-2">
                            {newArrivals[currentHeroSlide]?.name}
                          </h3>
                          <p className="text-primary-foreground/70 text-sm mb-3 capitalize">
                            {newArrivals[currentHeroSlide]?.subcategory}
                          </p>
                          
                          {newArrivals[currentHeroSlide]?.originalPrice && (
                            <motion.div 
                              className="bg-gold text-primary px-3 py-1 rounded-full text-sm font-medium mb-3 inline-block"
                              initial={{ scale: 0, rotate: -10 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ 
                                duration: 0.6, 
                                delay: 0.7,
                                type: "spring",
                                stiffness: 200
                              }}
                            >
                              Save ₹{((newArrivals[currentHeroSlide]?.originalPrice || 0) - (newArrivals[currentHeroSlide]?.price || 0)).toLocaleString('en-IN')}
                            </motion.div>
                          )}
                          
                          <div className="flex items-center justify-center gap-4 text-sm text-primary-foreground/70">
                            <div className="flex items-center gap-1">
                              <span>★</span>
                              <span>{newArrivals[currentHeroSlide]?.rating}</span>
                            </div>
                            <div>
                              {newArrivals[currentHeroSlide]?.reviews} reviews
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <motion.div 
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            {newArrivals.map((_, index) => (
              <motion.button
                key={`new-arrivals-indicator-${index}`}
                onClick={() => setCurrentHeroSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  currentHeroSlide === index 
                    ? "bg-gold scale-125" 
                    : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </motion.div>
        </section>
      ) : (
        // Fallback section if no new arrivals
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">New Arrivals</h2>
              <p className="text-muted-foreground mb-8">Coming soon! Check back for our latest collection.</p>
              <Button variant="goldOutline" size="lg" asChild>
                <Link to="/new-arrivals">Explore Products</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Customer Reviews */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12 sm:mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3"
            >
              What Our Customers Say
            </motion.p>
            <motion.h2
              variants={slideInUp}
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground"
            >
              Loved by Thousands
            </motion.h2>
          </motion.div>

          {/* Dynamic Review Carousel */}
          <div className="relative max-w-4xl mx-auto mb-12 sm:mb-16">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-1000 ease-out"
                style={{ transform: `translateX(-${currentReview * 100}%)` }}
              >
                {customerReviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    className="w-full flex-shrink-0 px-2 sm:px-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: currentReview === index ? 1 : 0.7,
                      scale: currentReview === index ? 1 : 0.95
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="bg-background p-6 sm:p-8 md:p-12 rounded-lg shadow-sm text-center max-w-3xl mx-auto">
                      <div className="flex items-center justify-center mb-4 sm:mb-6">
                        {[...Array(review.rating)].map((_, i) => (
                          <svg key={`${review.id}-star-${i}`} className="w-5 h-5 sm:w-6 sm:h-6 text-gold fill-current mx-0.5 sm:mx-1" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-muted-foreground text-base sm:text-lg md:text-xl mb-6 sm:mb-8 leading-relaxed italic">
                        "{review.review}"
                      </p>
                      <div className="flex items-center justify-center">
                        <img 
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mr-3 sm:mr-4"
                        />
                        <div className="text-left">
                          <p className="font-medium text-foreground text-base sm:text-lg">{review.name}</p>
                          <p className="text-muted-foreground text-sm sm:text-base">{review.location}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Review Indicators */}
            <div className="flex justify-center mt-6 sm:mt-8 gap-2">
              {customerReviews.map((_, index) => (
                <button
                  key={`review-indicator-${index}`}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    currentReview === index 
                      ? "bg-gold scale-125" 
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-16 text-muted-foreground">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">4.9</p>
                <p className="text-xs sm:text-sm uppercase tracking-wide">Average Rating</p>
              </div>
              <div className="w-px h-8 sm:h-12 bg-border" />
              <div className="text-center">
                <p className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">2,500+</p>
                <p className="text-xs sm:text-sm uppercase tracking-wide">Happy Customers</p>
              </div>
              <div className="w-px h-8 sm:h-12 bg-border" />
              <div className="text-center">
                <p className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">98%</p>
                <p className="text-xs sm:text-sm uppercase tracking-wide">Satisfaction Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6">
                Crafting Luxury
                <br />
                <span className="italic">Since 2020</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                Born from a passion for timeless design and sustainable practices, Luxora began as a vision to create beautiful, conscious lifestyle products that celebrate both craftsmanship and environmental responsibility.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                Every piece in our collection tells a story of careful curation, ethical sourcing, and dedication to quality that transcends trends. We believe luxury should be accessible, sustainable, and meaningful.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button variant="goldOutline" size="lg" className="text-sm sm:text-base" asChild>
                  <Link to="/about">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="minimal" size="lg" className="text-sm sm:text-base" asChild>
                  <Link to="/sustainability">Our Values</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                  alt="Luxora Brand Story"
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-background p-4 sm:p-6 rounded-lg shadow-lg border"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-center">
                    <p className="text-xl sm:text-2xl font-serif text-foreground">4+</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Years</p>
                  </div>
                  <div className="w-px h-6 sm:h-8 bg-border" />
                  <div className="text-center">
                    <p className="text-xl sm:text-2xl font-serif text-foreground">50K+</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Products Sold</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-gold text-primary p-3 sm:p-4 rounded-full"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lifestyle Blog Highlights */}
      <section className="py-12 sm:py-16 lg:py-24 bg-cream">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
                Journal
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground">
                The Luxora Edit
              </h2>
            </div>
            <Button variant="minimal" asChild className="hidden sm:flex text-sm sm:text-base">
              <Link to="/blog">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="relative overflow-hidden aspect-[4/3] mb-4 sm:mb-6">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                      <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs tracking-widest uppercase px-2 sm:px-3 py-1 sm:py-1.5 font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2">
                    {post.date}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl text-foreground group-hover:text-gold transition-colors duration-300 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
          {/* Mobile View All Button */}
          <div className="text-center mt-8 sm:hidden">
            <Button variant="minimal" asChild>
              <Link to="/blog">View All</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-nude/20" />
        <div className="relative container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gold font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
              Stay Connected
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-3 sm:mb-4">
              Join the Luxora Circle
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
              Be the first to discover new arrivals, exclusive offers, and
              curated lifestyle inspiration delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-10 sm:h-12 border-border focus:border-gold text-sm sm:text-base"
              />
              <Button variant="gold" size="lg" className="whitespace-nowrap text-sm sm:text-base">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3 sm:mt-4">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
