import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Target, Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const beliefs = [
  {
    number: "01",
    title: "Quality Over Quantity",
    description:
      "We believe in creating fewer, better things. Each piece in our collection is thoughtfully designed to last, both in style and substance. We reject the disposable culture of fast fashion in favor of timeless pieces that become more meaningful with time.",
  },
  {
    number: "02",
    title: "Conscious Creation",
    description:
      "Every decision we make considers its impact on people and planet. From material selection to manufacturing processes, we choose the path that honors both craftsmanship and environmental responsibility. Sustainability isn't a marketing term—it's our foundation.",
  },
  {
    number: "03",
    title: "Authentic Beauty",
    description:
      "True luxury lies in authenticity, not excess. We celebrate natural materials, honest design, and the imperfect beauty of handcrafted goods. Our aesthetic is rooted in simplicity, allowing the inherent quality of materials and craftsmanship to shine.",
  },
  {
    number: "04",
    title: "Mindful Living",
    description:
      "We design for intentional living. Our products encourage you to slow down, appreciate the present, and surround yourself with things that truly matter. Less clutter, more meaning. Less noise, more clarity.",
  },
  {
    number: "05",
    title: "Community & Connection",
    description:
      "We're building more than a brand—we're cultivating a community of like-minded individuals who value quality, sustainability, and conscious living. Together, we're proving that commerce can be a force for good.",
  },
  {
    number: "06",
    title: "Transparent Practices",
    description:
      "We believe you have the right to know where your products come from and how they're made. We're committed to radical transparency in our supply chain, pricing, and business practices. No secrets, no greenwashing.",
  },
];

const principles = [
  {
    icon: Heart,
    title: "Design with Purpose",
    description: "Every element serves a function, every detail tells a story",
  },
  {
    icon: Sparkles,
    title: "Celebrate Craftsmanship",
    description: "Honor the hands and minds that create beautiful things",
  },
  {
    icon: Target,
    title: "Choose Sustainability",
    description: "Make decisions that benefit future generations",
  },
  {
    icon: Users,
    title: "Build Community",
    description: "Create connections that transcend transactions",
  },
];

const Manifesto = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
            alt="Our Manifesto"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/70 to-primary/90" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.p
              variants={fadeInUp}
              className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-6"
            >
              Our Manifesto
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-8 leading-[1.1]"
            >
              What We
              <br />
              <span className="italic">Stand For</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-primary-foreground/90 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12"
            >
              A declaration of our values, our vision, and our commitment to
              creating a more thoughtful, sustainable, and beautiful world.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 text-primary-foreground/70 text-sm">
                <div className="w-12 h-px bg-primary-foreground/30"></div>
                <span>Scroll to explore</span>
                <div className="w-12 h-px bg-primary-foreground/30"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-gradient-to-b from-primary-foreground/60 to-transparent"></div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-6">
                Our Philosophy
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-tight">
                In a world of excess, we choose intention. In a culture of speed,
                we embrace patience.
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Luxora Lifestyle was founded on the belief that true luxury isn't
                  about having more—it's about having better. It's about choosing
                  pieces that resonate with your values, that tell your story, that
                  become more precious with time.
                </p>
                <p>
                  We're not interested in trends that fade or products that break.
                  We're building a legacy of quality, sustainability, and timeless
                  design. Every piece we create is a small rebellion against the
                  disposable culture that dominates modern commerce.
                </p>
                <p>
                  This manifesto is our promise to you, to our artisan partners, to
                  our planet, and to future generations. These aren't just words—
                  they're the principles that guide every decision we make.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                Core Beliefs
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                What We Believe
              </h2>
            </div>

            <div className="space-y-20">
              {beliefs.map((belief, index) => (
                <motion.div
                  key={belief.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-shrink-0">
                      <span className="font-serif text-6xl md:text-7xl text-gold/20">
                        {belief.number}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                        {belief.title}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {belief.description}
                      </p>
                    </div>
                  </div>
                  {index < beliefs.length - 1 && (
                    <div className="mt-12 h-px bg-border"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                Guiding Principles
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                How We Work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-8 bg-cream hover:shadow-elevated transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <principle.icon className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {principle.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-9xl font-serif">"</div>
          <div className="absolute bottom-10 right-10 text-9xl font-serif rotate-180">
            "
          </div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
              We don't just sell products. We invite you into a movement—a
              conscious choice to live with less, but live better.
            </blockquote>
            <cite className="text-gold text-lg not-italic">
              — Elena Vasquez, Founder
            </cite>
          </motion.div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-6">
                Our Promise
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
                Our Commitment to You
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-12">
                <p>
                  We promise to never compromise on quality for profit. To always
                  choose sustainability over convenience. To remain transparent
                  about our practices, even when it's uncomfortable. To treat our
                  artisan partners with respect and pay them fairly. To listen to
                  our community and evolve based on your feedback.
                </p>
                <p>
                  We promise to keep learning, improving, and pushing ourselves to
                  do better. We won't claim perfection—we're on a journey, and we
                  invite you to join us. Together, we can prove that business can
                  be a force for good, that luxury can be sustainable, and that
                  conscious choices can create lasting change.
                </p>
              </div>

              <div className="p-8 bg-cream border-l-4 border-gold">
                <p className="text-foreground font-medium mb-4">
                  This is more than a manifesto—it's an invitation.
                </p>
                <p className="text-muted-foreground">
                  An invitation to slow down, to choose quality, to live with
                  intention. An invitation to join a community that values
                  substance over status, meaning over materialism. An invitation
                  to be part of something bigger than ourselves.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
              Join the Movement
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Explore our collection of thoughtfully designed, sustainably crafted
              pieces that embody these principles.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/new-arrivals">
                  Shop Collection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">Our Story</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/sustainability">Sustainability</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Manifesto;
