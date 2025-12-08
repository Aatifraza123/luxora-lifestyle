import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { Checkbox } from "@/components/ui/checkbox";
import { products, Product } from "@/data/products";
import { cn } from "@/lib/utils";

const categoryFilters = ["All", "Clothing", "Accessories", "Home", "Footwear"];
const priceFilters = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $250", min: 100, max: 250 },
  { label: "$250 - $500", min: 250, max: 500 },
  { label: "Over $500", min: 500, max: Infinity },
];
const colorFilters = [
  { name: "Black", hex: "#0D0D0D" },
  { name: "Sand", hex: "#C4B7A6" },
  { name: "Cognac", hex: "#9A463D" },
  { name: "Gold", hex: "#C9A86A" },
  { name: "Navy", hex: "#1B2951" },
];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Popular", value: "popular" },
];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Price filter
    if (selectedPrices.length > 0) {
      filtered = filtered.filter((p) =>
        selectedPrices.some((priceLabel) => {
          const priceRange = priceFilters.find((pf) => pf.label === priceLabel);
          return (
            priceRange && p.price >= priceRange.min && p.price < priceRange.max
          );
        })
      );
    }

    // Color filter
    if (selectedColors.length > 0) {
      filtered = filtered.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        filtered.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
        break;
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [selectedCategory, selectedPrices, selectedColors, sortBy]);

  const togglePrice = (label: string) => {
    setSelectedPrices((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );
  };

  const toggleColor = (name: string) => {
    setSelectedColors((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedPrices([]);
    setSelectedColors([]);
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedPrices.length > 0 ||
    selectedColors.length > 0;

  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-12 bg-cream">
        <div className="container mx-auto px-6">
          <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3 text-center">
            Collection
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground text-center">
            Shop All
          </h1>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="border-b border-border sticky top-[72px] bg-background z-30">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
              {categoryFilters.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 pb-1 border-b-2",
                    selectedCategory === cat
                      ? "text-gold border-gold"
                      : "text-muted-foreground hover:text-foreground border-transparent"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {hasActiveFilters && (
                  <span className="w-5 h-5 bg-gold text-primary-foreground text-xs rounded-full flex items-center justify-center">
                    {selectedPrices.length + selectedColors.length + (selectedCategory !== "All" ? 1 : 0)}
                  </span>
                )}
              </Button>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2"
                  onClick={() => setShowSort(!showSort)}
                >
                  Sort
                  <ChevronDown className="h-4 w-4" />
                </Button>
                {showSort && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-elevated rounded-sm z-40">
                    {sortOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setShowSort(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-3 text-sm transition-colors",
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
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside
              className={cn(
                "fixed md:relative inset-0 md:inset-auto z-40 md:z-auto bg-background md:bg-transparent transition-transform duration-300 md:translate-x-0 md:w-64 flex-shrink-0",
                showFilters ? "translate-x-0" : "-translate-x-full"
              )}
            >
              <div className="h-full md:h-auto overflow-y-auto p-6 md:p-0 md:sticky md:top-36">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-8 md:hidden">
                  <h3 className="font-serif text-xl">Filters</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowFilters(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gold hover:underline mb-6 flex items-center gap-1"
                  >
                    <X className="h-3 w-3" />
                    Clear all filters
                  </button>
                )}

                {/* Price Filter */}
                <div className="mb-8">
                  <h4 className="font-medium text-sm tracking-wide uppercase mb-4">
                    Price
                  </h4>
                  <div className="space-y-3">
                    {priceFilters.map((price) => (
                      <label
                        key={price.label}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <Checkbox
                          checked={selectedPrices.includes(price.label)}
                          onCheckedChange={() => togglePrice(price.label)}
                          className="border-border data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          {price.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="mb-8">
                  <h4 className="font-medium text-sm tracking-wide uppercase mb-4">
                    Color
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {colorFilters.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => toggleColor(color.name)}
                        className={cn(
                          "w-8 h-8 rounded-full transition-all duration-300 border-2",
                          selectedColors.includes(color.name)
                            ? "border-gold scale-110"
                            : "border-transparent hover:scale-110"
                        )}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Apply Button (Mobile) */}
                <div className="md:hidden mt-auto pt-6 border-t border-border">
                  <Button
                    variant="gold"
                    className="w-full"
                    onClick={() => setShowFilters(false)}
                  >
                    Apply Filters ({filteredProducts.length} products)
                  </Button>
                </div>
              </div>
            </aside>

            {/* Overlay */}
            {showFilters && (
              <div
                className="fixed inset-0 bg-primary/50 z-30 md:hidden"
                onClick={() => setShowFilters(false)}
              />
            )}

            {/* Product Grid */}
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-8">
                {filteredProducts.length} products
              </p>
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <ProductCard
                        {...product}
                        onQuickView={() => setQuickViewProduct(product)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-muted-foreground mb-4">
                    No products match your filters.
                  </p>
                  <Button variant="goldOutline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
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

export default Shop;
