import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ensureDataLoaded } from "@/lib/data-utils";
import { useEffect } from "react";
import Index from "./pages/Index";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import FAQ from "./pages/FAQ";
import Checkout from "./pages/Checkout";
import Manifesto from "./pages/Manifesto";
import NewArrivals from "./pages/NewArrivals";
import Clothing from "./pages/Clothing";
import Accessories from "./pages/Accessories";
import Footwear from "./pages/Footwear";
import HomeDecor from "./pages/HomeDecor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import AdminClothing from "./pages/admin/AdminClothing";
import AdminAccessories from "./pages/admin/AdminAccessories";
import AdminFootwear from "./pages/admin/AdminFootwear";
import AdminHomeDecor from "./pages/admin/AdminHomeDecor";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  // Ensure data is loaded when app starts
  useEffect(() => {
    ensureDataLoaded();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:id" element={<BlogPost />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsOfService />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/checkout" element={<Checkout />} />

                    <Route path="/manifesto" element={<Manifesto />} />
                    <Route path="/new-arrivals" element={<NewArrivals />} />
                    <Route path="/clothing" element={<Clothing />} />
                    <Route path="/accessories" element={<Accessories />} />
                    <Route path="/footwear" element={<Footwear />} />
                    <Route path="/home-decor" element={<HomeDecor />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/admin/clothing" element={<AdminClothing />} />
                    <Route path="/admin/accessories" element={<AdminAccessories />} />
                    <Route path="/admin/footwear" element={<AdminFootwear />} />
                    <Route path="/admin/home-decor" element={<AdminHomeDecor />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </BrowserRouter>
          </TooltipProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
