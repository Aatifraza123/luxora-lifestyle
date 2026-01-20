import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { 
  Package, 
  ShoppingBag, 
  FileText, 
  FolderOpen, 
  Users,
  Settings,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  X,
  ChevronDown,
  ChevronRight,
  Shirt,
  Watch,
  Footprints,
  Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { productsApi, categoriesApi, blogApi, heroSlidesApi, uploadApi } from "@/lib/api";

const Admin = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [expandedSections, setExpandedSections] = useState({
    products: true // Start with products section expanded
  });

  // Check if user is admin
  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      navigate("/login");
    }
  }, [isAuthenticated, user, navigate]);

  // Show loading or return null while redirecting
  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "hero", label: "Hero Settings", icon: Settings },
    { 
      id: "products", 
      label: "Products", 
      icon: Package,
      hasDropdown: true,
      subItems: [
        { id: "products", label: "All Products", path: "/admin" },
        { id: "clothing", label: "Clothing", icon: Shirt, path: "/admin/clothing" },
        { id: "accessories", label: "Accessories", icon: Watch, path: "/admin/accessories" },
        { id: "footwear", label: "Footwear", icon: Footprints, path: "/admin/footwear" },
        { id: "home-decor", label: "Home Décor", icon: Home, path: "/admin/home-decor" },
      ]
    },
    { id: "categories", label: "Categories", icon: FolderOpen },
    { id: "blog", label: "Blog Posts", icon: FileText },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "users", label: "Users", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Admin Panel
            </h1>
            <p className="text-muted-foreground">
              Manage your entire website from here
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 xl:col-span-1">
              <div className="bg-cream p-4 lg:p-6 rounded-sm lg:sticky lg:top-32">
                <nav className="space-y-1 lg:space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isExpanded = expandedSections[item.id];
                    
                    return (
                      <div key={item.id}>
                        {item.hasDropdown ? (
                          <>
                            <button
                              onClick={() => toggleSection(item.id)}
                              className={`w-full flex items-center justify-between gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-sm transition-colors hover:bg-background text-foreground text-sm lg:text-base`}
                            >
                              <div className="flex items-center gap-2 lg:gap-3 min-w-0">
                                <Icon className="h-4 w-4 lg:h-5 lg:w-5 flex-shrink-0" />
                                <span className="font-medium truncate">{item.label}</span>
                              </div>
                              {isExpanded ? (
                                <ChevronDown className="h-3 w-3 lg:h-4 lg:w-4 flex-shrink-0" />
                              ) : (
                                <ChevronRight className="h-3 w-3 lg:h-4 lg:w-4 flex-shrink-0" />
                              )}
                            </button>
                            {isExpanded && (
                              <div className="ml-2 lg:ml-4 mt-1 lg:mt-2 space-y-1">
                                {item.subItems.map((subItem) => {
                                  const SubIcon = subItem.icon;
                                  return subItem.path ? (
                                    <Link
                                      key={subItem.id}
                                      to={subItem.path}
                                      className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-1.5 lg:py-2 rounded-sm transition-colors hover:bg-gold hover:text-primary-foreground text-xs lg:text-sm"
                                    >
                                      {SubIcon && <SubIcon className="h-3 w-3 lg:h-4 lg:w-4 flex-shrink-0" />}
                                      <span className="truncate">{subItem.label}</span>
                                    </Link>
                                  ) : (
                                    <button
                                      key={subItem.id}
                                      onClick={() => setActiveSection(subItem.id)}
                                      className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-1.5 lg:py-2 rounded-sm transition-colors text-xs lg:text-sm ${
                                        activeSection === subItem.id
                                          ? "bg-gold text-primary-foreground"
                                          : "hover:bg-background text-foreground"
                                      }`}
                                    >
                                      {SubIcon && <SubIcon className="h-3 w-3 lg:h-4 lg:w-4 flex-shrink-0" />}
                                      <span className="truncate">{subItem.label}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </>
                        ) : (
                          <button
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-sm transition-colors text-sm lg:text-base ${
                              activeSection === item.id
                                ? "bg-gold text-primary-foreground"
                                : "hover:bg-background text-foreground"
                            }`}
                          >
                            <Icon className="h-4 w-4 lg:h-5 lg:w-5 flex-shrink-0" />
                            <span className="font-medium truncate">{item.label}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 xl:col-span-4">
              <div className="bg-cream p-4 sm:p-6 lg:p-8 rounded-sm">
                {activeSection === "dashboard" && <DashboardSection />}
                {activeSection === "hero" && <HeroSection />}
                {activeSection === "products" && <ProductsSection />}
                {activeSection === "categories" && <CategoriesSection />}
                {activeSection === "blog" && <BlogSection />}
                {activeSection === "orders" && <OrdersSection />}
                {activeSection === "users" && <UsersSection />}
                {activeSection === "settings" && <SettingsSection />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

// Dashboard Section
const DashboardSection = () => {
  const [stats, setStats] = useState({
    products: 0,
    blogPosts: 0,
    orders: 0,
    users: 0,
  });
  const { toast } = useToast();

  useEffect(() => {
    loadStats();
    
    // Listen for product updates
    const handleProductsUpdated = () => {
      loadStats();
    };
    
    window.addEventListener('products_updated', handleProductsUpdated);
    window.addEventListener('product_added', handleProductsUpdated);
    window.addEventListener('product_deleted', handleProductsUpdated);
    window.addEventListener('product_modified', handleProductsUpdated);
    
    return () => {
      window.removeEventListener('products_updated', handleProductsUpdated);
      window.removeEventListener('product_added', handleProductsUpdated);
      window.removeEventListener('product_deleted', handleProductsUpdated);
      window.removeEventListener('product_modified', handleProductsUpdated);
    };
  }, []);

  const loadStats = async () => {
    try {
      const [products, blogPosts] = await Promise.all([
        productsApi.getAll(),
        blogApi.getAll(),
      ]);

      setStats({
        products: products.length,
        blogPosts: blogPosts.length,
        orders: 0, // TODO: Implement orders API
        users: 0, // TODO: Implement users API
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
      // Fallback to localStorage
      const products = JSON.parse(localStorage.getItem("luxora_products") || "[]");
      const blogPosts = JSON.parse(localStorage.getItem("luxora_blog_posts") || "[]");
      const orders = JSON.parse(localStorage.getItem("luxora_orders") || "[]");
      const users = JSON.parse(localStorage.getItem("luxora_users") || "[]");

      setStats({
        products: products.length,
        blogPosts: blogPosts.length,
        orders: orders.length,
        users: users.length,
      });
    }
  };

  const seedSampleData = () => {
    // Enhanced Sample products with more New Arrivals
    const sampleProducts = [
      {
        id: "1",
        name: "Minimalist Linen Shirt",
        slug: "minimalist-linen-shirt",
        description: "Breathable linen shirt perfect for summer days. Crafted from premium European linen.",
        price: 7120,
        originalPrice: 9600,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
        images: [
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
          "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800"
        ],
        category: "clothing",
        subcategory: "shirts",
        colors: ["White", "Beige", "Navy"],
        sizes: ["S", "M", "L", "XL"],
        details: ["100% European Linen", "Relaxed fit", "Machine washable"],
        stock: 45,
        rating: 4.8,
        reviews: 124,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "2",
        name: "Leather Crossbody Bag",
        slug: "leather-crossbody-bag",
        description: "Handcrafted leather bag with adjustable strap. Made from premium Italian leather.",
        price: 12720,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
        images: [
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"
        ],
        category: "accessories",
        subcategory: "bags",
        colors: ["Brown", "Black", "Tan"],
        details: ["Italian leather", "Adjustable strap", "Multiple compartments"],
        stock: 23,
        rating: 4.9,
        reviews: 89,
        isNew: true,
        isTrending: true,
      },
      {
        id: "3",
        name: "Organic Cotton Sweater",
        slug: "organic-cotton-sweater",
        description: "Cozy organic cotton sweater with a modern fit. Perfect for layering.",
        price: 10000,
        originalPrice: 13200,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800",
        images: [
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800",
          "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=800"
        ],
        category: "clothing",
        subcategory: "sweaters",
        colors: ["Cream", "Charcoal", "Sage"],
        sizes: ["XS", "S", "M", "L", "XL"],
        details: ["100% Organic cotton", "Modern fit", "Sustainable production"],
        stock: 32,
        rating: 4.7,
        reviews: 67,
        isNew: true,
        isTrending: true,
      },
      {
        id: "4",
        name: "Ceramic Coffee Mug Set",
        slug: "ceramic-coffee-mug-set",
        description: "Set of 4 handmade ceramic mugs. Each piece is unique with subtle variations.",
        price: 5440,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
        images: [
          "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
        ],
        category: "home-decor",
        subcategory: "kitchen",
        colors: ["White", "Grey", "Terracotta"],
        details: ["Handmade ceramic", "Dishwasher safe", "Set of 4", "Microwave safe"],
        stock: 67,
        rating: 4.7,
        reviews: 156,
        isNew: true,
      },
      {
        id: "5",
        name: "Suede Chelsea Boots",
        slug: "suede-chelsea-boots",
        description: "Classic chelsea boots in premium suede. Timeless design meets modern comfort.",
        price: 15120,
        originalPrice: 20000,
        image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
        images: [
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800",
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"
        ],
        category: "footwear",
        subcategory: "boots",
        colors: ["Tan", "Black", "Grey"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        details: ["Premium suede", "Leather sole", "Elastic side panels", "Cushioned insole"],
        stock: 34,
        rating: 4.9,
        reviews: 203,
        isNew: true,
        isSale: true,
        isTrending: true,
      },
      {
        id: "6",
        name: "Silk Scarf Collection",
        slug: "silk-scarf-collection",
        description: "Luxurious silk scarf with hand-painted botanical prints. A versatile accessory.",
        price: 7600,
        image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800",
        images: [
          "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800",
          "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800"
        ],
        category: "accessories",
        subcategory: "scarves",
        colors: ["Botanical Green", "Ocean Blue", "Sunset Orange"],
        details: ["100% Silk", "Hand-painted design", "90cm x 90cm", "Dry clean only"],
        stock: 28,
        rating: 4.8,
        reviews: 92,
        isNew: true,
        isTrending: true,
      },
      {
        id: "7",
        name: "Wool Throw Blanket",
        slug: "wool-throw-blanket",
        description: "Cozy merino wool blanket. Perfect for adding warmth and style to any room.",
        price: 10320,
        image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800",
        images: [
          "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800",
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
        ],
        category: "home-decor",
        subcategory: "textiles",
        colors: ["Cream", "Grey", "Navy"],
        details: ["100% Merino wool", "Dry clean only", "Made in Scotland", "150cm x 200cm"],
        stock: 42,
        rating: 4.8,
        reviews: 78,
        isNew: true,
        isLimited: true,
      },
      {
        id: "8",
        name: "Minimalist Watch",
        slug: "minimalist-watch",
        description: "Clean, minimalist watch design with premium materials. Timeless elegance.",
        price: 19600,
        originalPrice: 25600,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
        images: [
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
          "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800"
        ],
        category: "accessories",
        subcategory: "watches",
        colors: ["Silver", "Gold", "Black"],
        details: ["Swiss movement", "Sapphire crystal", "Water resistant", "Leather strap"],
        stock: 15,
        rating: 4.9,
        reviews: 134,
        isNew: true,
        isSale: true,
        isTrending: true,
      }
    ];

    // Sample blog posts
    const sampleBlogPosts = [
      {
        id: "1",
        title: "The Art of Minimalist Living",
        slug: "art-of-minimalist-living",
        excerpt: "Discover how less can truly be more in your daily life",
        content: "Minimalism is more than just a design aesthetic—it's a way of life. In this comprehensive guide, we explore how embracing minimalism can lead to greater clarity, reduced stress, and a more intentional existence. From decluttering your physical space to simplifying your digital life, we'll show you practical steps to incorporate minimalist principles into every aspect of your daily routine.",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800",
        author: {
          name: "Sarah Chen",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        },
        date: "Jan 15, 2024",
        category: "Lifestyle",
        tags: ["minimalism", "lifestyle", "wellness"],
        readTime: "5 min read",
        readingTime: 5,
        featured: true,
      },
    ];

    localStorage.setItem("luxora_products", JSON.stringify(sampleProducts));
    localStorage.setItem("luxora_blog_posts", JSON.stringify(sampleBlogPosts));
    
    // Dispatch custom events to notify components of data updates
    window.dispatchEvent(new CustomEvent("luxora_products_updated"));
    window.dispatchEvent(new CustomEvent("luxora_blog_posts_updated"));
    
    loadStats();
    toast({ title: "Sample data added successfully!" });
  };

  const statItems = [
    { label: "Total Products", value: stats.products, icon: Package },
    { label: "Blog Posts", value: stats.blogPosts, icon: FileText },
    { label: "Orders", value: stats.orders, icon: ShoppingBag },
    { label: "Users", value: stats.users, icon: Users },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl text-foreground">Dashboard</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {statItems.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-background p-6 rounded-sm border border-border"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <Icon className="h-12 w-12 text-gold" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Products Section
const ProductsSection = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const apiProducts = await productsApi.getAll();
      setProducts(apiProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    }
  };

  const saveProducts = async (updatedProducts: any[]) => {
    // Products are already saved to database via API calls
    setProducts(updatedProducts);
    // Dispatch global events to notify all components
    window.dispatchEvent(new CustomEvent("products_updated"));
    window.dispatchEvent(new CustomEvent("product_modified"));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const productData = {
      name: formData.get("name"),
      slug: (formData.get("name") as string).toLowerCase().replace(/\s+/g, "-"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      originalPrice: formData.get("originalPrice") ? Number(formData.get("originalPrice")) : undefined,
      image: formData.get("image"),
      category: formData.get("category"),
      subcategory: formData.get("subcategory"),
      colors: (formData.get("colors") as string).split(",").map(c => c.trim()).filter(c => c),
      sizes: (formData.get("sizes") as string).split(",").map(s => s.trim()).filter(s => s),
      stock: Number(formData.get("stock")),
      rating: 4.5,
      reviews: 0,
      isNew: formData.get("isNew") === "on",
      isTrending: formData.get("isTrending") === "on",
      isSale: formData.get("isSale") === "on",
    };

    try {
      if (editingProduct) {
        await productsApi.update(editingProduct._id || editingProduct.id, productData);
        toast({ title: "Product updated successfully" });
        // Dispatch global update event
        window.dispatchEvent(new CustomEvent("product_modified"));
      } else {
        await productsApi.create(productData);
        toast({ title: "Product added successfully" });
        // Dispatch global add event
        window.dispatchEvent(new CustomEvent("product_added"));
      }
      
      await loadProducts(); // Reload from database
      setShowForm(false);
      setEditingProduct(null);
      
      // Dispatch general products updated event
      window.dispatchEvent(new CustomEvent("products_updated"));
    } catch (error) {
      console.error('Failed to save product:', error);
      toast({ title: "Failed to save product", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await productsApi.delete(id);
        await loadProducts(); // Reload from database
        toast({ title: "Product deleted successfully" });
        
        // Dispatch global delete events
        window.dispatchEvent(new CustomEvent("product_deleted"));
        window.dispatchEvent(new CustomEvent("products_updated"));
      } catch (error) {
        console.error('Failed to delete product:', error);
        toast({ title: "Failed to delete product", variant: "destructive" });
      }
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl text-foreground">Products</h2>
        <Button variant="gold" size="sm" onClick={() => { setShowForm(true); setEditingProduct(null); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {showForm && (
        <div className="mb-8 bg-background p-6 rounded-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h3>
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingProduct(null); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" defaultValue={editingProduct?.name} required />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingProduct?.category} required />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={editingProduct?.description} required />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="price">Price</Label>
                <Input id="price" name="price" type="number" defaultValue={editingProduct?.price} required />
              </div>
              <div>
                <Label htmlFor="originalPrice">Original Price (optional)</Label>
                <Input id="originalPrice" name="originalPrice" type="number" defaultValue={editingProduct?.originalPrice} />
              </div>
              <div>
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" name="stock" type="number" defaultValue={editingProduct?.stock || 0} required />
              </div>
            </div>
            <div>
              <Label htmlFor="image">Image URL</Label>
              <Input id="image" name="image" defaultValue={editingProduct?.image} required />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="subcategory">Subcategory</Label>
                <Input id="subcategory" name="subcategory" defaultValue={editingProduct?.subcategory} />
              </div>
              <div>
                <Label htmlFor="colors">Colors (comma separated)</Label>
                <Input id="colors" name="colors" defaultValue={editingProduct?.colors?.join(", ")} placeholder="White, Black, Blue" />
              </div>
              <div>
                <Label htmlFor="sizes">Sizes (comma separated)</Label>
                <Input id="sizes" name="sizes" defaultValue={editingProduct?.sizes?.join(", ")} placeholder="S, M, L, XL" />
              </div>
            </div>
            
            {/* Product Status Checkboxes */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-cream rounded-sm">
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="isNew" 
                  name="isNew" 
                  defaultChecked={editingProduct?.isNew || false}
                  className="rounded border-border"
                />
                <Label htmlFor="isNew" className="text-sm font-medium">New Arrival (Show in Hero)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="isTrending" 
                  name="isTrending" 
                  defaultChecked={editingProduct?.isTrending || false}
                  className="rounded border-border"
                />
                <Label htmlFor="isTrending" className="text-sm font-medium">Trending</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="isSale" 
                  name="isSale" 
                  defaultChecked={editingProduct?.isSale || false}
                  className="rounded border-border"
                />
                <Label htmlFor="isSale" className="text-sm font-medium">On Sale</Label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="gold">
                {editingProduct ? "Update Product" : "Add Product"}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingProduct(null); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {products.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No products yet. Add your first product!</p>
          </div>
        ) : (
          products.map((product) => (
            <div key={product._id || product.id} className="bg-background p-4 rounded-sm border border-border flex items-center gap-4">
              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-sm" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.category} • ₹{product.price.toLocaleString('en-IN')}</p>
                <p className="text-xs text-muted-foreground">Stock: {product.stock}</p>
                <div className="flex gap-1 mt-1">
                  {product.isNew && <span className="text-xs bg-gold text-primary px-2 py-0.5 rounded">New</span>}
                  {product.isTrending && <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded">Trending</span>}
                  {product.isSale && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">Sale</span>}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(product)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(product._id || product.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Categories Section
const CategoriesSection = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    const stored = localStorage.getItem("luxora_categories");
    if (stored) {
      setCategories(JSON.parse(stored));
    } else {
      // Default categories
      const defaultCategories = [
        { id: "1", name: "Clothing", slug: "clothing" },
        { id: "2", name: "Accessories", slug: "accessories" },
        { id: "3", name: "Footwear", slug: "footwear" },
        { id: "4", name: "Home Décor", slug: "home-decor" },
      ];
      setCategories(defaultCategories);
      localStorage.setItem("luxora_categories", JSON.stringify(defaultCategories));
    }
  };

  const saveCategories = (updatedCategories: any[]) => {
    localStorage.setItem("luxora_categories", JSON.stringify(updatedCategories));
    setCategories(updatedCategories);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const categoryData = {
      id: editingCategory?.id || Date.now().toString(),
      name: formData.get("name"),
      slug: (formData.get("name") as string).toLowerCase().replace(/\s+/g, "-"),
    };

    let updatedCategories;
    if (editingCategory) {
      updatedCategories = categories.map(c => c.id === editingCategory.id ? categoryData : c);
      toast({ title: "Category updated successfully" });
    } else {
      updatedCategories = [...categories, categoryData];
      toast({ title: "Category added successfully" });
    }

    saveCategories(updatedCategories);
    setShowForm(false);
    setEditingCategory(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this category?")) {
      const updatedCategories = categories.filter(c => c.id !== id);
      saveCategories(updatedCategories);
      toast({ title: "Category deleted successfully" });
    }
  };

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl text-foreground">Categories</h2>
        <Button variant="gold" size="sm" onClick={() => { setShowForm(true); setEditingCategory(null); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Button>
      </div>

      {showForm && (
        <div className="mb-8 bg-background p-6 rounded-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">
              {editingCategory ? "Edit Category" : "Add New Category"}
            </h3>
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingCategory(null); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Category Name</Label>
              <Input id="name" name="name" defaultValue={editingCategory?.name} required />
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="gold">
                {editingCategory ? "Update Category" : "Add Category"}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingCategory(null); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="bg-background p-4 rounded-sm border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.slug}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(category)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(category.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSlide, setEditingSlide] = useState<any>(null);
  const [previewImage, setPreviewImage] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    loadHeroSlides();
  }, []);

  const loadHeroSlides = async () => {
    try {
      const slides = await heroSlidesApi.getAllForAdmin();
      setHeroSlides(slides);
    } catch (error) {
      console.error('Failed to load hero slides:', error);
      setHeroSlides([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const slideData = {
      title: formData.get("title"),
      subtitle: formData.get("subtitle"),
      description: formData.get("description"),
      image: formData.get("image"),
      buttonText: formData.get("buttonText"),
      buttonLink: formData.get("buttonLink"),
      isActive: formData.get("isActive") === "on",
      order: Number(formData.get("order")) || 0,
    };

    try {
      if (editingSlide) {
        await heroSlidesApi.update(editingSlide._id || editingSlide.id, slideData);
        toast({ title: "Hero slide updated successfully" });
      } else {
        await heroSlidesApi.create(slideData);
        toast({ title: "Hero slide added successfully" });
      }
      
      await loadHeroSlides();
      setShowForm(false);
      setEditingSlide(null);
      setPreviewImage("");
    } catch (error) {
      console.error('Failed to save hero slide:', error);
      toast({ title: "Failed to save hero slide", variant: "destructive" });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const result = await uploadApi.uploadFile(file);
      setPreviewImage(result.url);
      // Update the image input field
      const imageInput = document.getElementById("image") as HTMLInputElement;
      if (imageInput) {
        imageInput.value = result.url;
      }
      toast({ title: "Image uploaded successfully!" });
    } catch (error) {
      console.error('Upload failed:', error);
      toast({ title: "Image upload failed", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this hero slide?")) {
      try {
        await heroSlidesApi.delete(id);
        await loadHeroSlides();
        toast({ title: "Hero slide deleted successfully" });
      } catch (error) {
        console.error('Failed to delete hero slide:', error);
        toast({ title: "Failed to delete hero slide", variant: "destructive" });
      }
    }
  };

  const handleEdit = (slide: any) => {
    setEditingSlide(slide);
    setPreviewImage(slide.image || "");
    setShowForm(true);
  };

  const toggleActive = async (id: string) => {
    try {
      const slide = heroSlides.find(s => (s._id || s.id) === id);
      if (slide) {
        await heroSlidesApi.update(id, { ...slide, isActive: !slide.isActive });
        await loadHeroSlides();
        toast({ title: "Hero slide status updated" });
      }
    } catch (error) {
      console.error('Failed to update hero slide status:', error);
      toast({ title: "Failed to update hero slide status", variant: "destructive" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-2xl text-foreground">Hero Settings</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage homepage hero carousel slides. Active slides will auto-rotate every 6 seconds.
          </p>
        </div>
        <Button variant="gold" size="sm" onClick={() => { setShowForm(true); setEditingSlide(null); setPreviewImage(""); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Hero Slide
        </Button>
      </div>

      {showForm && (
        <div className="mb-8 bg-background p-6 rounded-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">
              {editingSlide ? "Edit Hero Slide" : "Add New Hero Slide"}
            </h3>
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingSlide(null); setPreviewImage(""); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Main Title</Label>
                <Input id="title" name="title" defaultValue={editingSlide?.title} required />
              </div>
              <div>
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input id="subtitle" name="subtitle" defaultValue={editingSlide?.subtitle} />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={editingSlide?.description} />
            </div>
            <div>
              <Label htmlFor="image">Background Image</Label>
              <div className="space-y-2">
                <Input id="image" name="image" defaultValue={editingSlide?.image} placeholder="Image URL or upload file below" />
                <div className="flex items-center gap-2">
                  <Input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-medium file:bg-gold file:text-primary-foreground hover:file:bg-gold-dark"
                  />
                  <span className="text-xs text-muted-foreground">Upload from local system</span>
                </div>
                {(previewImage || editingSlide?.image) && (
                  <div className="mt-2">
                    <img 
                      src={previewImage || editingSlide?.image} 
                      alt="Preview" 
                      className="w-full h-32 object-cover rounded-sm border border-border"
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="buttonText">Button Text</Label>
                <Input id="buttonText" name="buttonText" defaultValue={editingSlide?.buttonText || "Shop Now"} required />
              </div>
              <div>
                <Label htmlFor="buttonLink">Button Link</Label>
                <Input id="buttonLink" name="buttonLink" defaultValue={editingSlide?.buttonLink || "/new-arrivals"} required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="order">Display Order</Label>
                <Input id="order" name="order" type="number" defaultValue={editingSlide?.order || 0} />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <input 
                  type="checkbox" 
                  id="isActive" 
                  name="isActive" 
                  defaultChecked={editingSlide?.isActive !== false}
                  className="rounded border-border"
                />
                <Label htmlFor="isActive">Active (show in carousel)</Label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="gold">
                {editingSlide ? "Update Slide" : "Add Slide"}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingSlide(null); setPreviewImage(""); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {heroSlides.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
            <Settings className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No hero slides yet. Add your first slide!</p>
          </div>
        ) : (
          heroSlides.map((slide) => (
            <div key={slide._id || slide.id} className="bg-background p-4 rounded-sm border border-border">
              <div className="flex items-center gap-4">
                <img src={slide.image} alt={slide.title} className="w-24 h-16 object-cover rounded-sm" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{slide.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      slide.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {slide.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      Order: {slide.order}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{slide.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">{slide.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => toggleActive(slide._id || slide.id)}
                    className={slide.isActive ? 'text-green-600' : 'text-gray-600'}
                  >
                    {slide.isActive ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleEdit(slide)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(slide._id || slide.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Blog Section
const BlogSection = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    const stored = localStorage.getItem("luxora_blog_posts");
    if (stored) {
      setPosts(JSON.parse(stored));
    }
  };

  const savePosts = (updatedPosts: any[]) => {
    localStorage.setItem("luxora_blog_posts", JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const postData = {
      id: editingPost?.id || Date.now().toString(),
      title: formData.get("title"),
      slug: (formData.get("title") as string).toLowerCase().replace(/\s+/g, "-"),
      excerpt: formData.get("excerpt"),
      content: formData.get("content"),
      image: formData.get("image"),
      category: formData.get("category"),
      tags: (formData.get("tags") as string).split(",").map(t => t.trim()),
      author: {
        name: formData.get("authorName"),
        avatar: "https://ui-avatars.com/api/?name=" + encodeURIComponent(formData.get("authorName") as string),
      },
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      readTime: formData.get("readTime"),
      readingTime: Number(formData.get("readTime")?.toString().split(" ")[0]),
      featured: false,
    };

    let updatedPosts;
    if (editingPost) {
      updatedPosts = posts.map(p => p.id === editingPost.id ? postData : p);
      toast({ title: "Blog post updated successfully" });
    } else {
      updatedPosts = [...posts, postData];
      toast({ title: "Blog post added successfully" });
    }

    savePosts(updatedPosts);
    setShowForm(false);
    setEditingPost(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      const updatedPosts = posts.filter(p => p.id !== id);
      savePosts(updatedPosts);
      toast({ title: "Blog post deleted successfully" });
    }
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl text-foreground">Blog Posts</h2>
        <Button variant="gold" size="sm" onClick={() => { setShowForm(true); setEditingPost(null); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Post
        </Button>
      </div>

      {showForm && (
        <div className="mb-8 bg-background p-6 rounded-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">
              {editingPost ? "Edit Blog Post" : "Add New Blog Post"}
            </h3>
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingPost(null); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={editingPost?.title} required />
            </div>
            <div>
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea id="excerpt" name="excerpt" defaultValue={editingPost?.excerpt} required />
            </div>
            <div>
              <Label htmlFor="content">Content</Label>
              <Textarea id="content" name="content" rows={8} defaultValue={editingPost?.content} required />
            </div>
            <div>
              <Label htmlFor="image">Featured Image URL</Label>
              <Input id="image" name="image" defaultValue={editingPost?.image} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingPost?.category} required />
              </div>
              <div>
                <Label htmlFor="authorName">Author Name</Label>
                <Input id="authorName" name="authorName" defaultValue={editingPost?.author?.name} required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input id="tags" name="tags" defaultValue={editingPost?.tags?.join(", ")} placeholder="fashion, lifestyle" />
              </div>
              <div>
                <Label htmlFor="readTime">Read Time</Label>
                <Input id="readTime" name="readTime" defaultValue={editingPost?.readTime} placeholder="5 min read" required />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="gold">
                {editingPost ? "Update Post" : "Add Post"}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingPost(null); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
            <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No blog posts yet. Create your first post!</p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="bg-background p-4 rounded-sm border border-border flex items-center gap-4">
              <img src={post.image} alt={post.title} className="w-20 h-20 object-cover rounded-sm" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{post.title}</h3>
                <p className="text-sm text-muted-foreground">{post.category} • {post.date}</p>
                <p className="text-xs text-muted-foreground">By {post.author.name}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(post)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(post.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Orders Section
const OrdersSection = () => {
  return (
    <div>
      <h2 className="font-serif text-2xl text-foreground mb-6">Orders</h2>
      <p className="text-muted-foreground mb-6">
        View and manage customer orders
      </p>
      <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-4">No orders yet</p>
        <Button variant="outline">View All Orders</Button>
      </div>
    </div>
  );
};

// Users Section
const UsersSection = () => {
  return (
    <div>
      <h2 className="font-serif text-2xl text-foreground mb-6">Users</h2>
      <p className="text-muted-foreground mb-6">
        Manage user accounts and permissions
      </p>
      <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
        <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-4">
          User management coming soon
        </p>
        <Button variant="outline">View Users</Button>
      </div>
    </div>
  );
};

// Settings Section
const SettingsSection = () => {
  return (
    <div>
      <h2 className="font-serif text-2xl text-foreground mb-6">Settings</h2>
      <p className="text-muted-foreground mb-6">
        Configure your website settings
      </p>
      <div className="text-center py-12 border-2 border-dashed border-border rounded-sm">
        <Settings className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-4">
          Settings panel coming soon
        </p>
        <Button variant="outline">Configure Settings</Button>
      </div>
    </div>
  );
};

export default Admin;
