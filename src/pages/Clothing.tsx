import { useState, useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { Product } from "@/data/products";
import { useProducts } from "@/hooks/use-products";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const subcategories = ["All", "Blazers", "Knitwear", "Pants", "Dresses", "Shirts"];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

const Clothing = () => {
  const { products } = useProducts();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showSort, setShowSort] = useState(false);

  const clothingProducts = useMemo(() => {
    let filtered = products.filter((p) => p.category === "clothing");

    if (selectedSubcategory !== "All") {
      filtered = filtered.filter((p) => 
        p.subcategory?.toLowerCase() === selectedSubcategory.toLowerCase()
      );
    }

    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [products, selectedSubcategory, sortBy]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
            alt="Clothing Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInUp}
              className="text-gold font-medium tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 sm:mb-4"
            >
              Timeless Essentials
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4 sm:mb-6 leading-[1.1]"
            >
              Clothing
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-white/90 text-base sm:text-lg md:text-xl max-w-2xl mx-auto"
            >
              Curated pieces designed to transcend seasons and trends
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Subcategory Navigation */}
      <section className="border-b border-border sticky top-[72px] bg-background z-30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-3 sm:py-4">
            <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 overflow-x-auto scrollbar-hide">
              {subcategories.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubcategory(sub)}
                  className={cn(
                    "text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 pb-1 border-b-2 flex-shrink-0",
                    selectedSubcategory === sub
                      ? "text-gold border-gold"
                      : "text-muted-foreground hover:text-foreground border-transparent"
                  )}
                >
                  {sub}
                </button>
              ))}
            </div>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-xs sm:text-sm"
                onClick={() => setShowSort(!showSort)}
              >
                Sort
                <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              {showSort && (
                <div className="absolute right-0 top-full mt-2 w-40 sm:w-48 bg-background border border-border shadow-elevated rounded-sm z-40">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setShowSort(false);
                      }}
                      className={cn(
                        "w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm transition-colors",
                        sortBy === option.value
                          ? "text-gold bg-cream"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-12">
            <p className="text-sm text-muted-foreground">
              {clothingProducts.length} products
            </p>
          </div>

          {clothingProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {clothingProducts.map((product, index) => (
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
            <div className="text-center py-16 sm:py-20">
              <p className="text-muted-foreground mb-4">
                No products in this category yet.
              </p>
              <Button variant="goldOutline" onClick={() => setSelectedSubcategory("All")}>
                View All Clothing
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

export default Clothing;
