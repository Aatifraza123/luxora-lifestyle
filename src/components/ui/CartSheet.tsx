import { Link } from "react-router-dom";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { cn } from "@/lib/utils";

interface CartSheetProps {
  children: React.ReactNode;
}

export function CartSheet({ children }: CartSheetProps) {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="px-4 sm:px-6 py-4 border-b">
          <SheetTitle className="flex items-center gap-2 text-base sm:text-lg">
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
            Shopping Cart ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 sm:px-6">
            <ShoppingBag className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
            <h3 className="font-serif text-lg sm:text-xl text-foreground mb-2">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Add items to get started
            </p>
            <Button variant="gold" size="sm" asChild>
              <Link to="/new-arrivals">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-4 sm:px-6">
              <div className="space-y-4 py-4">
                {items.map((item) => {
                  const itemId = item.id || item._id;
                  return (
                    <div
                      key={`${itemId}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-3 sm:gap-4 group"
                    >
                      {/* Product Image */}
                      <Link
                        to={`/product/${itemId}`}
                        className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-secondary overflow-hidden"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <Link
                            to={`/product/${itemId}`}
                            className="font-medium text-xs sm:text-sm text-foreground hover:text-gold transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => removeFromCart(itemId)}
                            className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0 p-1 -m-1"
                          >
                            <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                          </button>
                        </div>

                        {/* Color & Size */}
                        <div className="flex items-center gap-2 sm:gap-3 text-xs text-muted-foreground mb-3">
                          {item.selectedColor && (
                            <span>Color: {item.selectedColor}</span>
                          )}
                          {item.selectedSize && (
                            <>
                              {item.selectedColor && <span>•</span>}
                              <span>Size: {item.selectedSize}</span>
                            </>
                          )}
                        </div>

                        {/* Quantity & Price */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 border border-border">
                            <button
                              onClick={() =>
                                updateQuantity(itemId, item.quantity - 1)
                              }
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-secondary transition-colors touch-manipulation"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 sm:w-10 text-center text-xs sm:text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(itemId, item.quantity + 1)
                              }
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-secondary transition-colors touch-manipulation"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-medium text-foreground text-xs sm:text-sm">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="border-t pt-4 pb-4 sm:pb-6 px-4 sm:px-6 space-y-4">
              {/* Subtotal */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-sm text-muted-foreground">
                  Calculated at checkout
                </span>
              </div>

              <Separator />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="font-serif text-base sm:text-lg">Total</span>
                <span className="font-serif text-lg sm:text-2xl text-foreground">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Checkout Button */}
              <Button variant="gold" size="lg" className="w-full h-11 sm:h-12 text-sm sm:text-base" asChild>
                <Link to="/checkout">Proceed to Checkout</Link>
              </Button>

              <Button variant="outline" size="lg" className="w-full h-10 sm:h-11 text-sm" asChild>
                <Link to="/new-arrivals">Continue Shopping</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
