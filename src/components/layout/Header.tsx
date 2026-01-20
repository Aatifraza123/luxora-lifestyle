import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Search, ShoppingBag, User, ChevronDown, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/ui/CartSheet";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Shop", path: "#", hasDropdown: true },
  { name: "Journal", path: "/blog" },
];

// Expanded for Mega Menu
const shopCategories = [
  { name: "New Arrivals", path: "/new-arrivals", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&q=80" },
  { name: "Clothing", path: "/clothing", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80" },
  { name: "Accessories", path: "/accessories", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80" },
  { name: "Home Décor", path: "/home-decor", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showShopDropdown, setShowShopDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close Mobile Menu on Route Change
  useEffect(() => setIsMobileMenuOpen(false), [location]);

  const handleLogout = () => {
    logout();
    setShowUserDropdown(false);
    navigate("/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-gray-100 py-3 text-black"
          : "bg-transparent border-transparent py-6 text-black" // Assuming dark hero sections, text might need to be white initially. If site is mostly light, keep text-black.
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* 1. BRAND LOGO */}
        <Link to="/" className="flex items-center gap-2 z-50 group">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-black text-white flex items-center justify-center font-serif text-lg sm:text-xl font-bold rounded-sm group-hover:bg-[#D4AF37] transition-colors">L</div>
          <div className="flex flex-col">
             <span className="font-serif text-lg sm:text-xl tracking-[0.15em] font-bold leading-none">LUXORA</span>
             <span className="text-[7px] sm:text-[8px] uppercase tracking-[0.3em] text-gray-500">Lifestyle</span>
          </div>
        </Link>

        {/* 2. DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.path}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setShowShopDropdown(true)}
              onMouseLeave={() => link.hasDropdown && setShowShopDropdown(false)}
            >
              {link.hasDropdown ? (
                <div
                  className={cn(
                    "text-xs font-bold uppercase tracking-[0.15em] py-4 transition-colors flex items-center gap-1 hover:text-[#D4AF37] cursor-pointer",
                    "text-gray-600"
                  )}
                >
                  {link.name}
                  <ChevronDown className={cn("w-3 h-3 transition-transform", showShopDropdown ? "rotate-180" : "")}/>
                </div>
              ) : (
                <Link
                  to={link.path}
                  className={cn(
                    "text-xs font-bold uppercase tracking-[0.15em] py-4 transition-colors flex items-center gap-1 hover:text-[#D4AF37]",
                    location.pathname === link.path ? "text-black" : "text-gray-600"
                  )}
                >
                  {link.name}
                </Link>
              )}

              {/* MEGA MENU DROPDOWN */}
              {link.hasDropdown && showShopDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                  <div className="w-screen max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl">
                    <div className="bg-white shadow-2xl border border-gray-100 p-4 sm:p-6 rounded-sm animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                        {shopCategories.map((cat) => (
                          <Link key={cat.path} to={cat.path} className="group text-center">
                            <div className="overflow-hidden mb-2 sm:mb-3 aspect-square bg-gray-100 rounded-sm">
                              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors block">{cat.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* 3. ICONS & ACTIONS */}
        <div className="flex items-center gap-4">
           {/* Search */}
           <Button variant="ghost" size="icon" className="hidden sm:flex hover:text-[#D4AF37]">
             <Search className="w-5 h-5" />
           </Button>

           {/* User Account */}
           <div className="relative hidden lg:block group" onMouseEnter={() => setShowUserDropdown(true)} onMouseLeave={() => setShowUserDropdown(false)}>
              <Button variant="ghost" size="icon" onClick={() => !isAuthenticated && navigate('/login')}>
                 {isAuthenticated && user?.avatar ? (
                    <img src={user.avatar} alt="User" className="w-6 h-6 rounded-full border border-gray-200"/>
                 ) : (
                    <User className="w-5 h-5"/>
                 )}
              </Button>
              
              {/* User Dropdown */}
              {isAuthenticated && showUserDropdown && (
                 <div className="absolute top-full right-0 pt-2 w-48">
                    <div className="bg-white shadow-xl border border-gray-100 rounded-sm py-2 overflow-hidden animate-in fade-in slide-in-from-top-1">
                       <div className="px-4 py-2 border-b border-gray-50 mb-2">
                          <p className="text-sm font-bold truncate">{user?.name}</p>
                          <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                       </div>
                       <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#D4AF37]">My Profile</Link>
                       <Link to="/profile?tab=orders" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#D4AF37]">Order History</Link>
                       <Link to="/profile?tab=wishlist" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#D4AF37]">Wishlist</Link>
                       <Link to="/profile?tab=settings" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#D4AF37]">Settings</Link>
                       {user?.role === "admin" && (
                         <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#D4AF37] border-t border-gray-100 font-medium">
                           Admin Panel
                         </Link>
                       )}
                       <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2">
                          <LogOut className="w-3 h-3"/> Logout
                       </button>
                    </div>
                 </div>
              )}
           </div>

           {/* Cart */}
           <CartSheet>
             <Button variant="ghost" size="icon" className="relative hover:text-[#D4AF37]">
               <ShoppingBag className="w-5 h-5" />
               {totalItems > 0 && (
                 <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                   {totalItems}
                 </span>
               )}
             </Button>
           </CartSheet>

           {/* Mobile Menu Toggle */}
           <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
             {isMobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
           </Button>
        </div>
      </div>

      {/* 4. MOBILE MENU OVERLAY */}
      <div className={cn(
         "fixed inset-0 bg-white z-[90] lg:hidden transition-transform duration-500 ease-in-out pt-20 sm:pt-24 px-4 sm:px-6 overflow-y-auto",
         isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
         <nav className="flex flex-col gap-4 sm:gap-6">
            {navLinks.map((link) => (
               <div key={link.path}>
                  {link.hasDropdown ? (
                    <div className="text-xl sm:text-2xl font-serif font-bold flex items-center justify-between">
                      {link.name}
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5"/>
                    </div>
                  ) : (
                    <Link 
                       to={link.path} 
                       className="text-xl sm:text-2xl font-serif font-bold flex items-center justify-between"
                       onClick={() => setIsMobileMenuOpen(false)}
                    >
                       {link.name}
                    </Link>
                  )}
                  {/* Mobile Submenu */}
                  {link.hasDropdown && (
                     <div className="pl-3 sm:pl-4 mt-3 sm:mt-4 space-y-2 sm:space-y-3 border-l-2 border-gray-100">
                        {shopCategories.map(cat => (
                           <Link key={cat.path} to={cat.path} className="block text-sm uppercase tracking-widest text-gray-500 py-1" onClick={() => setIsMobileMenuOpen(false)}>
                              {cat.name}
                           </Link>
                        ))}
                     </div>
                  )}
               </div>
            ))}
            
            <div className="border-t border-gray-100 pt-6 sm:pt-8 mt-4 space-y-4">
               {isAuthenticated ? (
                  <>
                     <Link to="/profile" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"><User className="w-5 h-5"/></div>
                        <div>
                           <p className="font-bold">{user?.name}</p>
                           <p className="text-xs text-gray-500">View Profile</p>
                        </div>
                     </Link>
                     <Button variant="outline" className="w-full h-12" onClick={handleLogout}>Logout</Button>
                  </>
               ) : (
                  <Button className="w-full bg-black text-white h-12" onClick={() => {navigate('/login'); setIsMobileMenuOpen(false);}}>Sign In</Button>
               )}
            </div>
         </nav>
      </div>
    </header>
  );
}
