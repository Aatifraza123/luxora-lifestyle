import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2, BookOpen, Facebook, Linkedin as LinkedinIcon } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/products";

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === id);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (!post) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-background text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-bold text-9xl font-serif">404</span>
            <h1 className="font-serif text-4xl text-foreground mt-4 mb-6">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist or has been moved.</p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/blog">Back to Journal</Link>
            </Button>
          </motion.div>
        </div>
      </Layout>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);
  if (relatedPosts.length < 2) {
    const additionalPosts = blogPosts.filter((p) => p.id !== post.id && !relatedPosts.includes(p)).slice(0, 2 - relatedPosts.length);
    relatedPosts.push(...additionalPosts);
  }

  return (
    <Layout>
      {/* Reading Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gold z-50 origin-left" style={{ scaleX }} />

      <article>
        {/* 1. HERO HEADER */}
        <header className="relative pt-24 pb-0 overflow-hidden">
          {/* Back Button */}
          <div className="container mx-auto px-6 pt-8 relative z-20">
            <button 
              onClick={() => navigate("/blog")} 
              className="group flex items-center gap-2 text-muted-foreground hover:text-gold transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs uppercase tracking-[0.2em] font-medium">Back to Journal</span>
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative h-[60vh] min-h-[500px] mt-8">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            
            {/* Category Badge */}
            <div className="absolute top-8 left-8">
              <span className="bg-gold text-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                {post.category}
              </span>
            </div>
          </div>

          {/* Title Section */}
          <div className="container mx-auto px-6 relative -mt-32 z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl mx-auto bg-background p-8 md:p-12 shadow-elevated"
            >
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[1.1]">
                {post.title}
              </h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name} 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground">{post.author.name}</p>
                    <p className="text-xs">{post.author.role}</p>
                  </div>
                </div>
                <span className="hidden md:block w-px h-8 bg-border"></span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> {post.readingTime} min read
                </span>
              </div>
            </motion.div>
          </div>
        </header>

        {/* 2. ARTICLE BODY */}
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="relative max-w-5xl mx-auto">
            
            {/* Floating Share Bar - Sticky */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute top-0 -left-24 hidden xl:block"
            >
              <div className="sticky top-32 flex flex-col gap-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Share</span>
                <button className="w-12 h-12 border border-border hover:border-gold flex items-center justify-center hover:bg-gold hover:text-primary transition-all duration-300 group">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="w-12 h-12 border border-border hover:border-gold flex items-center justify-center hover:bg-gold hover:text-primary transition-all duration-300 group">
                  <LinkedinIcon className="w-4 h-4" />
                </button>
                <button className="w-12 h-12 border border-border hover:border-gold flex items-center justify-center hover:bg-gold hover:text-primary transition-all duration-300 group">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-3xl mx-auto"
            >
              
              {/* Key Takeaways */}
              <div className="relative bg-cream p-8 md:p-10 mb-16 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gold"></div>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-gold"/>
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-foreground mb-2">Key Takeaways</h3>
                    <p className="text-sm text-muted-foreground">Essential insights from this article</p>
                  </div>
                </div>
                <ul className="space-y-4 ml-16">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-muted-foreground leading-relaxed">Slow living is a choice to disconnect from frantic pacing and reconnect with intention.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-muted-foreground leading-relaxed">It emphasizes quality over quantity in possessions, relationships, and time.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-muted-foreground leading-relaxed">Change begins with small, deliberate actions like single-tasking and quiet reflection.</span>
                  </li>
                </ul>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                {post.content.split("\n\n").map((paragraph, index) => (
                  <p 
                    key={index} 
                    className={`text-muted-foreground leading-[1.8] mb-6 ${
                      index === 0 
                        ? "text-xl first-letter:text-7xl first-letter:font-serif first-letter:text-gold first-letter:mr-4 first-letter:float-left first-letter:leading-[0.8]" 
                        : ""
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Pull Quote */}
              <div className="my-16 py-12 px-8 md:px-12 bg-primary text-primary-foreground relative overflow-hidden">
                <div className="absolute top-4 left-4 text-8xl font-serif text-gold/20">"</div>
                <blockquote className="relative z-10">
                  <p className="font-serif text-2xl md:text-3xl italic leading-relaxed mb-4">
                    "The goal is to cultivate a life that feels less like a race and more like a journey."
                  </p>
                  <cite className="text-sm text-primary-foreground/70 not-italic">— {post.author.name}</cite>
                </blockquote>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 my-12">
                <span className="text-sm text-muted-foreground">Tags:</span>
                <span className="px-4 py-1.5 bg-cream text-foreground text-sm hover:bg-gold hover:text-primary transition-colors cursor-pointer">
                  {post.category}
                </span>
                <span className="px-4 py-1.5 bg-cream text-foreground text-sm hover:bg-gold hover:text-primary transition-colors cursor-pointer">
                  Lifestyle
                </span>
                <span className="px-4 py-1.5 bg-cream text-foreground text-sm hover:bg-gold hover:text-primary transition-colors cursor-pointer">
                  Mindfulness
                </span>
              </div>

              {/* Author Card */}
              <div className="mt-20 p-8 md:p-10 bg-cream border-t-4 border-gold">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">About the Author</p>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name} 
                    className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl text-foreground mb-2">{post.author.name}</h3>
                    <p className="text-gold text-sm mb-4">{post.author.role}</p>
                    <p className="text-muted-foreground leading-relaxed">
                      {post.author.name} is passionate about sustainable living and mindful design. 
                      Through thoughtful storytelling, they inspire others to embrace intentional living.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Share Buttons */}
              <div className="xl:hidden mt-12 pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">Share this article</p>
                <div className="flex gap-3">
                  <button className="flex-1 h-12 border border-border hover:border-gold flex items-center justify-center gap-2 hover:bg-gold hover:text-primary transition-all duration-300">
                    <Facebook className="w-4 h-4" />
                    <span className="text-sm font-medium">Share</span>
                  </button>
                  <button className="flex-1 h-12 border border-border hover:border-gold flex items-center justify-center gap-2 hover:bg-gold hover:text-primary transition-all duration-300">
                    <LinkedinIcon className="w-4 h-4" />
                    <span className="text-sm font-medium">Share</span>
                  </button>
                  <button className="h-12 px-6 border border-border hover:border-gold flex items-center justify-center hover:bg-gold hover:text-primary transition-all duration-300">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 3. RELATED ARTICLES */}
        {relatedPosts.length > 0 && (
          <section className="py-24 bg-cream">
            <div className="container mx-auto px-6">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                  <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">More Stories</p>
                  <h2 className="font-serif text-4xl md:text-5xl text-foreground">Continue Reading</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {relatedPosts.map((relatedPost, index) => (
                    <motion.article 
                      key={relatedPost.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="group"
                    >
                      <Link to={`/blog/${relatedPost.id}`}>
                        <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-secondary">
                          <img 
                            src={relatedPost.image} 
                            alt={relatedPost.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                          />
                          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
                        </div>
                        <div>
                          <p className="text-xs text-gold font-bold uppercase tracking-[0.2em] mb-3">
                            {relatedPost.category}
                          </p>
                          <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4 leading-tight transition-colors group-hover:text-gold">
                            {relatedPost.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {relatedPost.excerpt}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-2">
                              <Clock className="w-3 h-3"/> {relatedPost.readingTime} min read
                            </span>
                            <span className="flex items-center gap-2 text-gold group-hover:translate-x-2 transition-transform">
                              Read More →
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>

                {/* Back to Blog */}
                <div className="text-center mt-16">
                  <Button variant="goldOutline" size="lg" asChild>
                    <Link to="/blog">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      View All Articles
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}
      </article>
    </Layout>
  );
};

export default BlogPost;
