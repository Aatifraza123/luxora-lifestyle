import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Truck, Lock } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData(e.target as HTMLFormElement);
    const customerDetails = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      apartment: formData.get("apartment"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip: formData.get("zip"),
    };

    handleRazorpayPayment(customerDetails);
  };

  const handleRazorpayPayment = (customerDetails: any) => {
    setIsProcessing(true);

    const shipping = 1200; // ₹1200 shipping
    const tax = totalPrice * 0.08;
    const total = totalPrice + shipping + tax;

    // Convert to paise (Razorpay uses smallest currency unit)
    const amountInPaise = Math.round(total * 100);

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your Razorpay Key ID
      amount: amountInPaise,
      currency: "INR",
      name: "Luxora Lifestyle",
      description: "Order Payment",
      image: "/favicon.ico",
      handler: function (response: any) {
        toast.success("Payment successful!", {
          description: `Payment ID: ${response.razorpay_payment_id}`,
        });
        clearCart();
        setTimeout(() => {
          navigate("/");
        }, 2000);
      },
      prefill: {
        name: `${customerDetails.firstName} ${customerDetails.lastName}`,
        email: customerDetails.email,
        contact: customerDetails.phone,
      },
      notes: {
        address: `${customerDetails.address}, ${customerDetails.apartment || ""}, ${customerDetails.city}, ${customerDetails.state} ${customerDetails.zip}`,
      },
      theme: {
        color: "#C9A86A", // Gold color
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
          toast.error("Payment cancelled");
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
    setIsProcessing(false);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="pt-32 pb-24 bg-background">
          <div className="container mx-auto px-6 max-w-2xl text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="font-serif text-3xl text-foreground mb-4">
              Your cart is empty
            </h1>
            <p className="text-muted-foreground mb-8">
              Add items to your cart before proceeding to checkout
            </p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/new-arrivals">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const shipping = 1200; // ₹1200 shipping
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Secure Checkout
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground">
              Complete Your Order
            </h1>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 lg:gap-12">
            {/* Checkout Form */}
            <div className="xl:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
                {/* Contact Information */}
                <div className="bg-cream p-4 sm:p-6 rounded-sm">
                  <h2 className="font-serif text-lg sm:text-xl text-foreground mb-4 sm:mb-6 flex items-center gap-2">
                    <Lock className="h-4 w-4 sm:h-5 sm:w-5" />
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-sm">First Name</Label>
                        <Input id="firstName" name="firstName" required className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-sm">Last Name</Label>
                        <Input id="lastName" name="lastName" required className="mt-1" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm">Email</Label>
                      <Input id="email" name="email" type="email" required className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" required className="mt-1" />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-cream p-4 sm:p-6 rounded-sm">
                  <h2 className="font-serif text-lg sm:text-xl text-foreground mb-4 sm:mb-6 flex items-center gap-2">
                    <Truck className="h-4 w-4 sm:h-5 sm:w-5" />
                    Shipping Address
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address" className="text-sm">Street Address</Label>
                      <Input id="address" name="address" required className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="apartment" className="text-sm">
                        Apartment, Suite, etc. (optional)
                      </Label>
                      <Input id="apartment" name="apartment" className="mt-1" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city" className="text-sm">City</Label>
                        <Input id="city" name="city" required className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="state" className="text-sm">State</Label>
                        <Input id="state" name="state" required className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="zip" className="text-sm">ZIP Code</Label>
                        <Input id="zip" name="zip" required className="mt-1" />
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  variant="gold" 
                  size="lg" 
                  type="submit" 
                  className="w-full h-12 sm:h-14 text-sm sm:text-base"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : `Proceed to Payment - ₹${total.toLocaleString('en-IN')}`}
                </Button>

                <div className="text-center space-y-2">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                    <Lock className="h-3 w-3" />
                    Secure payment powered by Razorpay
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports Credit/Debit Cards, UPI, Net Banking & Wallets
                  </p>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="xl:col-span-1">
              <div className="bg-cream p-4 sm:p-6 rounded-sm sticky top-24 lg:top-32">
                <h2 className="font-serif text-lg sm:text-xl text-foreground mb-4 sm:mb-6">
                  Order Summary
                </h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6 max-h-64 sm:max-h-80 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-3 sm:gap-4"
                    >
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-secondary flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-foreground line-clamp-2">
                          {item.name}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span>Qty: {item.quantity}</span>
                          {item.selectedColor && (
                            <>
                              <span>•</span>
                              <span>{item.selectedColor}</span>
                            </>
                          )}
                          {item.selectedSize && (
                            <>
                              <span>•</span>
                              <span>{item.selectedSize}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-right">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">₹{shipping.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">₹{tax.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex justify-between items-center">
                  <span className="font-serif text-lg">Total</span>
                  <span className="font-serif text-2xl text-foreground">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="mt-6 p-4 bg-background rounded-sm">
                  <p className="text-xs text-muted-foreground text-center">
                    <Lock className="h-3 w-3 inline mr-1" />
                    Secure checkout powered by Razorpay
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
