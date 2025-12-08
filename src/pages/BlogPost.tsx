import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2, Twitter, Linkedin } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/products";
import { cn } from "@/lib/utils";

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl text-foreground mb-4">
              Article Not Found
            </h1>
            <Button variant="goldOutline" asChild>
              <Link to="/blog">Back to Journal</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  const otherPosts =
    relatedPosts.length < 2
      ? [
          ...relatedPosts,
          ...blogPosts.filter((p) => p.id !== post.id && !relatedPosts.includes(p)).slice(0, 2 - relatedPosts.length),
        ]
      : relatedPosts;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-cream">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              className="mb-8 -ml-2 text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/blog")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Journal
            </Button>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="text-gold font-medium tracking-wide uppercase">
                {post.category}
              </span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTime} min read
              </span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-8 leading-tight animate-fade-in-up">
              {post.title}
            </h1>

            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-foreground text-lg">
                    {post.author.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground mr-2">Share:</span>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="relative overflow-hidden aspect-[16/9]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-6">
          <article className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {post.content.split("\n\n").map((paragraph, index) => (
                <p
                  key={index}
                  className={cn(
                    "text-foreground/80 leading-relaxed mb-6 text-lg",
                    index === 0 && "first-letter:text-5xl first-letter:font-serif first-letter:text-gold first-letter:mr-2 first-letter:float-left first-letter:leading-none"
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted-foreground">Tags:</span>
                <span className="px-3 py-1 bg-cream text-foreground text-sm tracking-wide">
                  {post.category}
                </span>
                <span className="px-3 py-1 bg-cream text-foreground text-sm tracking-wide">
                  Lifestyle
                </span>
                <span className="px-3 py-1 bg-cream text-foreground text-sm tracking-wide">
                  Luxora
                </span>
              </div>
            </div>

            {/* Author Box */}
            <div className="mt-12 p-8 bg-cream">
              <div className="flex items-start gap-6">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-20 h-20 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-sm text-gold font-medium tracking-wide uppercase mb-1">
                    Written by
                  </p>
                  <h3 className="font-serif text-2xl text-foreground mb-2">
                    {post.author.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {post.author.role} at Luxora Lifestyle. Passionate about curating
                    stories that inspire intentional living and thoughtful design.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Related Articles */}
      {otherPosts.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground mb-8 text-center">
                Continue Reading
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherPosts.map((relatedPost) => (
                  <article key={relatedPost.id} className="group bg-background hover-lift">
                    <Link to={`/blog/${relatedPost.id}`}>
                      <div className="relative overflow-hidden aspect-[4/3]">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span className="text-gold font-medium tracking-wide uppercase">
                            {relatedPost.category}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {relatedPost.readingTime} min
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-foreground group-hover:text-gold transition-colors duration-300">
                          {relatedPost.title}
                        </h3>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BlogPost;
