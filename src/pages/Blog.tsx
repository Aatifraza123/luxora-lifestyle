import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, TrendingUp, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { blogCategories } from "@/data/products";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [blogPosts, setBlogPosts] = useState<any[]>([]);

  useEffect(() => {
    // Load blog posts from localStorage
    const stored = localStorage.getItem("luxora_blog_posts");
    if (stored) {
      setBlogPosts(JSON.parse(stored));
    }
  }, []);

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter((post) => post.category === selectedCategory);

  const featuredPost = blogPosts.find((post) => post.featured);
  
  // Ensure filtered posts don't include the featured one to avoid duplication if "All" is selected
  const displayPosts = selectedCategory === "All" 
    ? filteredPosts.filter(post => post.id !== featuredPost?.id)
    : filteredPosts;

  return (
    <Layout>
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[80vh] sm:h-[85vh] lg:h-[95vh] min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop"
            alt="The Journal Background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto mt-8 sm:mt-12">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block py-1.5 px-3 sm:px-4 border border-white/20 rounded-full bg-white/5 backdrop-blur-md text-white/90 text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] mb-6 sm:mb-8">
              The Luxora Edit
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-white mb-6 sm:mb-8 leading-[1.1] drop-shadow-xl">
              Journal of <br/> <span className="italic font-light text-[#f0f0f0] opacity-90">Aesthetics</span>
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
              Curated perspectives on design, culture, and the art of intentional living.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3 text-white/40"
        >
           <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em]">Explore</span>
           <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-white/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* 2. TRENDING TICKER */}
      <div className="bg-[#0A0A0A] text-white py-3 sm:py-4 overflow-hidden border-b border-white/5 relative z-20">
         <div className="container mx-auto px-4 sm:px-6 flex items-center gap-4 sm:gap-6">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.15em] flex items-center gap-2 shrink-0">
               <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4"/> Trending:
            </span>
            <div className="flex-1 overflow-hidden mask-linear-fade">
               <motion.div 
                 animate={{ x: ["0%", "-50%"] }} 
                 transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                 className="flex whitespace-nowrap gap-8 sm:gap-12 text-xs sm:text-sm text-gray-400 font-light"
               >
                  <span>New Collection Launching Fall 2025</span>
                  <span>•</span>
                  <span>Interview with Elena Vasquez</span>
                  <span>•</span>
                  <span>Sustainable Luxury Guide</span>
                  <span>•</span>
                  <span>The Art of Ceramics</span>
                  <span>•</span>
                  <span>Modern Minimalism Trends</span>
                  {/* Duplicate for seamless loop */}
                  <span>•</span>
                  <span>New Collection Launching Fall 2025</span>
                  <span>•</span>
                  <span>Interview with Elena Vasquez</span>
               </motion.div>
            </div>
         </div>
      </div>

      {/* 3. STICKY CATEGORY FILTER */}
      <section className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100 py-4 sm:py-6 transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-hide">
          <div className="flex items-center md:justify-center min-w-max gap-2 sm:gap-3">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 text-xs font-bold uppercase tracking-widest transition-all rounded-full border flex-shrink-0 ${
                  selectedCategory === category
                    ? "bg-black text-white border-black shadow-lg scale-105"
                    : "bg-transparent text-gray-500 border-transparent hover:bg-gray-100 hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED ARTICLE (Cinematic Layout) */}
      {featuredPost && selectedCategory === "All" && (
        <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 max-w-[1800px] mx-auto">
          <Link to={`/blog/${featuredPost.id}`} className="group relative block w-full h-[400px] sm:h-[500px] lg:h-[650px] overflow-hidden rounded-md shadow-2xl">
            <div className="absolute inset-0 overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-105"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
            
            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-8 md:p-12 lg:p-20 text-white z-10">
               <div className="max-w-4xl">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 text-sm font-medium">
                     <span className="bg-[#D4AF37] text-black px-3 sm:px-4 py-1 sm:py-1.5 uppercase text-[9px] sm:text-[10px] tracking-[0.2em] font-bold">Featured Story</span>
                     <span className="flex items-center gap-1 sm:gap-2 opacity-80 text-xs tracking-wider uppercase"><Clock className="w-3 h-3 sm:w-4 sm:h-4"/> {featuredPost.readingTime} min read</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 sm:mb-6 leading-[1.1] group-hover:text-[#D4AF37] transition-colors duration-500">
                     {featuredPost.title}
                  </h2>
                  <p className="text-sm sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-10 max-w-2xl font-light leading-relaxed line-clamp-2 opacity-90">
                     {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-3 sm:gap-5">
                     <img src={featuredPost.author.avatar} alt={featuredPost.author.name} className="w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 p-0.5 object-cover"/>
                     <div>
                        <p className="text-xs font-bold uppercase tracking-[0.15em] mb-1">{featuredPost.author.name}</p>
                        <p className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-wider">{featuredPost.date}</p>
                     </div>
                  </div>
               </div>
            </div>
          </Link>
        </section>
      )}

      {/* 5. LATEST STORIES GRID */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F9F9F9]">
         <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4 border-b border-gray-200 pb-4 sm:pb-6">
               <div>
                  <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-xs">Curated</span>
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-3 text-black">Latest Stories</h2>
               </div>
               <Link to="/blog/archive" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] hover:text-[#D4AF37] transition-colors">
                  View Archive <ChevronRight className="w-3 h-3"/>
               </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 lg:gap-x-10 gap-y-12 sm:gap-y-16">
               {displayPosts.map((post) => (
                  <article key={post.id} className="group cursor-pointer flex flex-col h-full">
                     <Link to={`/blog/${post.id}`} className="block flex-grow">
                        <div className="relative aspect-[3/4] overflow-hidden mb-6 sm:mb-8 bg-gray-200 rounded-sm">
                           <span className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10 bg-white/95 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-black shadow-sm">
                              {post.category}
                           </span>
                           <img 
                              src={post.image} 
                              alt={post.title} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                           />
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] font-medium text-gray-400 mb-3 sm:mb-4 uppercase tracking-[0.15em]">
                           <span>{post.date}</span>
                           <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                           <span>{post.readingTime} min read</span>
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-black mb-3 sm:mb-4 leading-snug group-hover:text-[#D4AF37] transition-colors duration-300">
                           {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4 sm:mb-6 font-light">
                           {post.excerpt}
                        </p>
                     </Link>
                     <div className="mt-auto pt-4 sm:pt-6 border-t border-gray-100">
                        <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] group-hover:translate-x-2 transition-transform duration-300">
                           Read Story <ChevronRight className="w-3 h-3 text-[#D4AF37]"/>
                        </Link>
                     </div>
                  </article>
               ))}
            </div>

            {displayPosts.length === 0 && (
               <div className="text-center py-20 sm:py-32 bg-white rounded-lg border border-gray-100 shadow-sm">
                  <p className="text-gray-400 text-base sm:text-lg mb-6 font-light">No stories found in this category.</p>
                  <Button variant="outline" onClick={() => setSelectedCategory("All")} className="border-black hover:bg-black hover:text-white transition-colors">
                    Clear Filters
                  </Button>
               </div>
            )}
            
            {/* Mobile View Archive Link */}
            <div className="mt-8 sm:mt-12 text-center md:hidden">
                <Link to="/blog/archive" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] border-b border-black pb-1">
                  View Full Archive
                </Link>
            </div>
         </div>
      </section>

    </Layout>
  );
};

export default Blog;


