import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { useCart } from "@/contexts/CartContext";
import { useProducts } from "@/hooks/use-products";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products, loading } = useProducts();
  const product = products.find((p) => p.id === id || p._id === id || p.slug === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Show loading state
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
            <Button variant="gold" asChild>
              <Link to="/new-arrivals">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Ensure product has images array
  const productImages = product.images || [product.image];
  const similarProducts = products
    .filter((p) => p.category === product.category && (p.id !== product.id && p._id !== product._id))
    .slice(0, 4);

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="pt-20 pb-4 bg-background">
        <div className="container mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/new-arrivals" className="hover:text-gold transition-colors">
              Shop
            </Link>
            <span>/</span>
            <Link
              to={`/${product.category.toLowerCase()}`}
              className="hover:text-gold transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="pb-12 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            {/* Image Gallery */}
            <div className="space-y-3">
              {/* Main Image */}
              <div
                className="relative aspect-[3/4] bg-secondary overflow-hidden cursor-zoom-in"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
              >
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className={cn(
                    "w-full h-full object-cover transition-transform duration-700",
                    isZoomed && "scale-125"
                  )}
                />
                {/* Navigation Arrows */}
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImage(
                          (prev) =>
                            (prev - 1 + productImages.length) %
                            productImages.length
                        )
                      }
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold hover:text-primary-foreground transition-colors rounded-full"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImage(
                          (prev) => (prev + 1) % productImages.length
                        )
                      }
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold hover:text-primary-foreground transition-colors rounded-full"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                {/* Badges */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col gap-1">
                  {product.isNew && (
                    <span className="bg-primary text-primary-foreground text-[8px] sm:text-[9px] tracking-widest uppercase px-2 py-1 font-medium">
                      New
                    </span>
                  )}
                  {product.isSale && (
                    <span className="bg-gold text-primary-foreground text-[8px] sm:text-[9px] tracking-widest uppercase px-2 py-1 font-medium">
                      Sale
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "w-14 h-16 sm:w-16 sm:h-20 flex-shrink-0 overflow-hidden transition-all duration-300",
                      selectedImage === index
                        ? "ring-2 ring-gold"
                        : "opacity-60 hover:opacity-100"
                    )}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="md:sticky md:top-24 md:self-start space-y-4 sm:space-y-6">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase mb-1">
                  {product.category}
                </p>
                <h1 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-foreground mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-lg sm:text-xl lg:text-2xl font-medium">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm sm:text-base text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                {product.description}
              </p>

              {/* Color Selection */}
              {product.colors && Array.isArray(product.colors) && product.colors.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-3">
                    Color:{" "}
                    <span className="text-muted-foreground">
                      {product.colors[selectedColor]}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {product.colors.map((color, index) => (
                      <button
                        key={`color-${index}-${color}`}
                        onClick={() => setSelectedColor(index)}
                        className={cn(
                          "w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all duration-300 border-2 flex-shrink-0",
                          selectedColor === index
                            ? "border-gold scale-110"
                            : "border-transparent hover:scale-110"
                        )}
                        style={{ backgroundColor: color === 'White' ? '#ffffff' : color === 'Black' ? '#000000' : color === 'Navy' ? '#1B2951' : color === 'Beige' ? '#C4B7A6' : color === 'Brown' ? '#8B4513' : color === 'Tan' ? '#D2B48C' : color === 'Grey' ? '#808080' : color === 'Cream' ? '#F5F5DC' : color === 'Charcoal' ? '#36454F' : color === 'Sage' ? '#9CAF88' : color === 'Terracotta' ? '#E2725B' : color === 'Silver' ? '#C0C0C0' : color === 'Gold' ? '#FFD700' : '#C4B7A6' }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && Array.isArray(product.sizes) && product.sizes.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium">Size</p>
                    <Link to="/faq#products-sizing" className="text-xs text-gold hover:underline">
                      Size Guide
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                    {product.sizes.map((size, index) => (
                      <button
                        key={`size-${index}-${size}`}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "h-10 sm:h-12 border transition-all duration-300 text-sm font-medium flex items-center justify-center",
                          selectedSize === size
                            ? "border-gold bg-gold text-primary-foreground"
                            : "border-border hover:border-foreground"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <p className="text-sm font-medium mb-2">Quantity</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-medium text-sm">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button 
                  variant="gold" 
                  size="default" 
                  className="flex-1 h-11 sm:h-12 text-sm sm:text-base"
                  onClick={() => {
                    if (product) {
                      const selectedColorName = product.colors && product.colors[selectedColor] ? product.colors[selectedColor] : undefined;
                      const selectedSizeName = selectedSize || (product.sizes && product.sizes[0] ? product.sizes[0] : undefined);
                      addToCart(
                        product,
                        quantity,
                        selectedColorName,
                        selectedSizeName
                      );
                    }
                  }}
                  disabled={product.sizes && product.sizes.length > 1 && !selectedSize}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  className="px-4 h-11 sm:h-12 sm:w-auto w-full sm:flex-shrink-0"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4 transition-all",
                      isWishlisted && "fill-gold text-gold"
                    )}
                  />
                  <span className="ml-2 sm:hidden">Wishlist</span>
                </Button>
              </div>

              <Button 
                variant="default" 
                size="default" 
                className="w-full h-11 sm:h-12 text-sm sm:text-base"
                onClick={() => {
                  if (product) {
                    const selectedColorName = product.colors && product.colors[selectedColor] ? product.colors[selectedColor] : undefined;
                    const selectedSizeName = selectedSize || (product.sizes && product.sizes[0] ? product.sizes[0] : undefined);
                    addToCart(
                      product,
                      quantity,
                      selectedColorName,
                      selectedSizeName
                    );
                    navigate("/checkout");
                  }
                }}
                disabled={product.sizes && product.sizes.length > 1 && !selectedSize}
              >
                Buy Now
              </Button>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
                <div className="text-center py-2">
                  <Truck className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Free Shipping</p>
                </div>
                <div className="text-center py-2">
                  <RotateCcw className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">30-Day Returns</p>
                </div>
                <div className="text-center py-2">
                  <Shield className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">2-Year Warranty</p>
                </div>
              </div>

              {/* Accordion */}
              <Accordion type="single" collapsible className="border-t border-border">
                <AccordionItem value="description">
                  <AccordionTrigger className="text-sm font-medium">
                    Description
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {product.description}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="details">
                  <AccordionTrigger className="text-sm font-medium">
                    Material & Care
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 text-muted-foreground">
                      {product.details && Array.isArray(product.details) && product.details.map((detail, index) => (
                        <li key={`detail-${index}-${detail.substring(0, 10)}`}>• {detail}</li>
                      ))}
                      {(!product.details || !Array.isArray(product.details) || product.details.length === 0) && (
                        <li>• Premium quality materials</li>
                      )}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="shipping">
                  <AccordionTrigger className="text-sm font-medium">
                    Shipping & Returns
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    Free standard shipping on orders over ₹12,000. Express shipping
                    available at checkout. Returns accepted within 30 days of
                    purchase.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="container mx-auto px-6">
            <div className="text-center mb-8">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-2">
                You May Also Like
              </p>
              <h2 className="font-serif text-3xl text-foreground">
                Similar Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((p) => (
                <ProductCard key={p._id || p.id} {...p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetail;
