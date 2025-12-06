import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Input } from "@/components/ui/input";
import { products, categories, blogPosts } from "@/data/products";
import heroImage from "@/assets/hero-main.jpg";
import limitedEditionImage from "@/assets/limited-edition.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const newArrivals = products.filter((p) => p.isNew);
  const trendingProducts = products.filter((p) => p.isTrending);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % newArrivals.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [newArrivals.length]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxora Lifestyle - Elevate Your Everyday"
            className="w-full h-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
              New Collection 2024
            </p>
            <h1 className="font-serif text-5xl md:text-7xl text-primary-foreground leading-tight mb-6">
              Elevate Your
              <br />
              <span className="italic">Everyday</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-md leading-relaxed">
              Discover thoughtfully curated lifestyle essentials designed for
              the modern minimalist.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/shop">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
          <span className="text-primary-foreground/60 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-primary-foreground/60 to-transparent" />
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Explore
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Shop by Category
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group relative overflow-hidden bg-secondary aspect-[3/4] hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <p className="text-xs tracking-widest uppercase opacity-70 mb-1">
                    {category.description}
                  </p>
                  <h3 className="font-serif text-2xl">{category.name}</h3>
                  <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm tracking-wide">Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Slider */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                Just In
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                New Arrivals
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setCurrentSlide(
                    (prev) =>
                      (prev - 1 + newArrivals.length) % newArrivals.length
                  )
                }
                className="hover:bg-gold hover:text-primary-foreground hover:border-gold"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setCurrentSlide((prev) => (prev + 1) % newArrivals.length)
                }
                className="hover:bg-gold hover:text-primary-foreground hover:border-gold"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentSlide * (100 / 3)}%)`,
              }}
            >
              {newArrivals.map((product) => (
                <div
                  key={product.id}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
                >
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-2 mt-8 md:hidden">
            {newArrivals.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "bg-gold w-8" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Limited Edition Drop */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
            <div className="relative aspect-square lg:aspect-auto overflow-hidden">
              <img
                src={limitedEditionImage}
                alt="Limited Edition Collection"
                className="w-full h-full object-cover hover-zoom"
                loading="lazy"
              />
            </div>
            <div className="bg-primary text-primary-foreground p-12 lg:p-20 flex flex-col justify-center">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
                Limited Edition
              </p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
                The Artisan
                <br />
                <span className="italic">Collection</span>
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-8 max-w-md">
                Hand-crafted pieces celebrating the art of slow fashion.
                Limited quantities, timeless design, exceptional quality.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="gold" size="lg" asChild>
                  <Link to="/shop?collection=limited">
                    Explore Collection
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-serif">48</p>
                  <p className="text-sm text-primary-foreground/60">
                    Pieces Left
                  </p>
                </div>
                <div className="w-px h-12 bg-primary-foreground/20" />
                <div>
                  <p className="text-3xl font-serif">12</p>
                  <p className="text-sm text-primary-foreground/60">
                    Days Remaining
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Most Loved
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Trending Now
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="goldOutline" size="lg" asChild>
              <Link to="/shop">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Lifestyle Blog Highlights */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                Journal
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                The Luxora Edit
              </h2>
            </div>
            <Button variant="minimal" asChild className="hidden md:flex">
              <Link to="/blog">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link to={`/blog/${post.id}`}>
                  <div className="relative overflow-hidden aspect-[4/3] mb-6">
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
                  <p className="text-sm text-muted-foreground mb-2">
                    {post.date}
                  </p>
                  <h3 className="font-serif text-xl text-foreground group-hover:text-gold transition-colors duration-300 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-nude/20" />
        <div className="relative container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Stay Connected
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Join the Luxora Circle
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Be the first to discover new arrivals, exclusive offers, and
              curated lifestyle inspiration delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-12 border-border focus:border-gold"
              />
              <Button variant="gold" size="lg" className="whitespace-nowrap">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to our Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
