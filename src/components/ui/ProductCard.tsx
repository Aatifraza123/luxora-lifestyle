import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  id?: string;
  _id?: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
  onQuickView?: () => void;
}

export function ProductCard({
  id,
  _id,
  name,
  price,
  originalPrice,
  image,
  hoverImage,
  category,
  isNew,
  isSale,
  onQuickView,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  const productId = id || _id;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link to={`/product/${productId}`} className="block relative overflow-hidden bg-secondary aspect-[3/4]">
        <img
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isNew && (
            <span className="bg-primary text-primary-foreground text-[9px] tracking-widest uppercase px-2 py-1 font-medium">
              New
            </span>
          )}
          {isSale && (
            <span className="bg-gold text-primary-foreground text-[9px] tracking-widest uppercase px-2 py-1 font-medium">
              Sale
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div
          className={cn(
            "absolute right-3 top-3 flex flex-col gap-1 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          )}
        >
          <Button
            variant="ghost"
            size="icon"
            className="bg-background/90 backdrop-blur-sm hover:bg-gold hover:text-primary-foreground h-8 w-8"
            onClick={(e) => {
              e.preventDefault();
              setIsWishlisted(!isWishlisted);
            }}
          >
            <Heart
              className={cn(
                "h-3 w-3 transition-all",
                isWishlisted && "fill-gold text-gold"
              )}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-background/90 backdrop-blur-sm hover:bg-gold hover:text-primary-foreground h-8 w-8"
            onClick={(e) => {
              e.preventDefault();
              onQuickView?.();
            }}
          >
            <Eye className="h-3 w-3" />
          </Button>
        </div>

        {/* Add to Cart Button */}
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 p-3 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <Button
            variant="gold"
            size="sm"
            className="w-full gap-2"
            onClick={(e) => {
              e.preventDefault();
              addToCart({
                id,
                name,
                price,
                originalPrice,
                image,
                hoverImage,
                category,
                subcategory: category,
                description: "",
                details: [],
                colors: [],
                sizes: [],
                isNew,
                isSale,
                images: [image],
              });
            }}
          >
            <ShoppingBag className="h-3 w-3" />
            Add to Cart
          </Button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="pt-3">
        <p className="text-xs text-muted-foreground tracking-wider uppercase mb-1">
          {category}
        </p>
        <Link
          to={`/product/${productId}`}
          className="block font-medium text-foreground hover:text-gold transition-colors duration-300 line-clamp-2 text-sm"
        >
          {name}
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-medium text-foreground text-sm">₹{price.toLocaleString('en-IN')}</span>
          {originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
