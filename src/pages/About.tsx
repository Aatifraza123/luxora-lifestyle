import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import aboutHeroImage from "@/assets/about-hero.jpg";

const values = [
  {
    title: "Timeless Design",
    description:
      "We create pieces that transcend seasons, designed to be cherished for years, not discarded after trends fade.",
  },
  {
    title: "Quality First",
    description:
      "Every material is carefully sourced, every stitch intentional. We believe in investing in fewer, better things.",
  },
  {
    title: "Sustainable Practice",
    description:
      "From ethical sourcing to minimal packaging, sustainability guides every decision we make.",
  },
  {
    title: "Thoughtful Curation",
    description:
      "Each piece in our collection is selected to enhance your daily life, never to clutter it.",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80",
  "https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?w=400&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80",
  "https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=400&q=80",
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHeroImage}
            alt="The Luxora Vision"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-background" />
        </div>
        <div className="relative z-10 container mx-auto px-6 h-full flex items-center justify-center text-center">
          <div className="max-w-3xl animate-fade-in-up">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-5xl md:text-7xl text-primary-foreground leading-tight">
              The Luxora
              <br />
              <span className="italic">Vision</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
                Since 2018
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-tight">
                Redefining Modern
                <br />
                <span className="italic">Elegance</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Luxora Lifestyle was born from a simple belief: that the
                  objects we surround ourselves with should bring joy, serve a
                  purpose, and stand the test of time.
                </p>
                <p>
                  In a world of fast fashion and disposable goods, we chose a
                  different path. We partner with artisans and manufacturers who
                  share our commitment to quality, working together to create
                  pieces that honor traditional craftsmanship while embracing
                  modern sensibilities.
                </p>
                <p>
                  From our curated clothing collections to thoughtfully designed
                  home décor, every Luxora piece is an invitation to slow down,
                  appreciate beauty, and invest in things that truly matter.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"
                  alt="Luxora craftsmanship"
                  className="w-full h-full object-cover hover-zoom"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gold/10 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Our Philosophy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              What Guides Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-8 bg-background shadow-soft hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-px bg-gold mb-6" />
                <h3 className="font-serif text-xl text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Elena Vasquez - Founder"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-gold/10 -z-10" />
            </div>
            <div className="order-1 lg:order-2 animate-fade-in-up">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
                Behind the Brand
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
                Meet Elena
              </h2>
              <blockquote className="font-serif text-2xl text-foreground italic mb-8 leading-relaxed">
                "I wanted to create a brand that felt like coming home—familiar,
                comforting, yet always inspiring."
              </blockquote>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Elena Vasquez founded Luxora Lifestyle after a decade in the
                  fashion industry left her questioning the relentless pace of
                  consumption. Drawing from her Spanish heritage and travels
                  across Europe and Asia, she envisioned a brand that celebrates
                  the beauty of intentional living.
                </p>
                <p>
                  Today, Elena continues to lead the creative vision of Luxora,
                  personally curating each collection and building relationships
                  with the artisans who bring our pieces to life.
                </p>
              </div>
              <div className="mt-8">
                <p className="font-serif text-lg text-foreground">
                  Elena Vasquez
                </p>
                <p className="text-sm text-muted-foreground">
                  Founder & Creative Director
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Gallery Strip */}
      <section className="py-24 bg-cream overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <div className="text-center">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Visual Stories
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              The Luxora Life
            </h2>
          </div>
        </div>
        <div className="flex gap-4 animate-fade-in overflow-x-auto scrollbar-hide pb-4">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-80 aspect-[3/4] overflow-hidden"
            >
              <img
                src={img}
                alt={`Lifestyle ${index + 1}`}
                className="w-full h-full object-cover hover-zoom"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Ready to Elevate Your Everyday?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto">
            Discover our thoughtfully curated collection of lifestyle essentials.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/shop">
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
