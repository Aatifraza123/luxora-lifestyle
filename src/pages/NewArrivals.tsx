import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { Product } from "@/data/products";
import { useProducts } from "@/hooks/use-products";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Sparkles } from "lucide-react";

const NewArrivals = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { products } = useProducts();
  const newProducts = products.filter((p) => p.isNew);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80"
            alt="New Arrivals"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/80" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-gold" />
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm">
                Just Landed
              </p>
              <Sparkles className="h-5 w-5 text-gold" />
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-6xl md:text-8xl text-primary-foreground mb-6 leading-[1.1]"
            >
              New <span className="italic">Arrivals</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto"
            >
              Discover our latest collection of thoughtfully designed pieces
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <p className="text-sm text-muted-foreground">
              {newProducts.length} new products
            </p>
          </div>

          {newProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {newProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard
                    {...product}
                    onQuickView={() => setQuickViewProduct(product)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground mb-4">
                No new arrivals at the moment. Check back soon!
              </p>
              <Button variant="goldOutline" onClick={() => window.location.href = "/new-arrivals"}>
                Shop All Products
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </Layout>
  );
};

export default NewArrivals;
