import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { blogPosts, blogCategories } from "@/data/products";
import { cn } from "@/lib/utils";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => post.id !== featuredPost?.id);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-cream">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
              Journal
            </p>
            <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
              The Luxora Edit
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Explore our curated collection of articles on lifestyle, craftsmanship,
              wellness, and the art of intentional living.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {blogCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "gold" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="tracking-wide"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && selectedCategory === "All" && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <Link
              to={`/blog/${featuredPost.id}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
            >
              <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-primary-foreground text-xs tracking-widest uppercase px-4 py-2 font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center py-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="text-gold font-medium tracking-wide uppercase">
                    {featuredPost.category}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readingTime} min read
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4 group-hover:text-gold transition-colors duration-300">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      {featuredPost.author.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {featuredPost.date}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <article
                key={post.id}
                className="group bg-background hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs tracking-widest uppercase px-3 py-1.5 font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTime} min
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-foreground">
                        {post.author.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No articles found in this category.
              </p>
              <Button
                variant="goldOutline"
                className="mt-4"
                onClick={() => setSelectedCategory("All")}
              >
                View All Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
              Stay Inspired
            </p>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Subscribe to Our Journal
            </h2>
            <p className="text-primary-foreground/70 mb-8">
              Receive our latest articles, style guides, and exclusive content
              directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-gold transition-colors"
              />
              <Button variant="gold" size="lg">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
