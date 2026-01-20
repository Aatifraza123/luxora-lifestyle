import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { uploadApi, productsApi } from "@/lib/api";

const AdminHomeDecor = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    image: "",
    subcategory: "furniture",
    colors: "",
    sizes: "",
    details: "",
    stock: "",
    isNew: false,
    isTrending: false,
    isSale: false,
  });

  const subcategories = ["furniture", "lighting", "textiles", "kitchen", "decor"];

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      navigate("/login");
      return;
    }
    loadProducts();
  }, [isAuthenticated, user, navigate]);

  const loadProducts = async () => {
    try {
      const allProducts = await productsApi.getAll();
      const homeDecorProducts = allProducts.filter(p => p.category === "home-decor");
      setProducts(homeDecorProducts);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      name: formData.name,
      slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
      description: formData.description,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      image: formData.image,
      images: [formData.image],
      category: "home-decor",
      subcategory: formData.subcategory,
      colors: formData.colors.split(',').map(c => c.trim()).filter(c => c),
      sizes: formData.sizes ? formData.sizes.split(',').map(s => s.trim()).filter(s => s) : [],
      details: formData.details.split(',').map(d => d.trim()).filter(d => d),
      stock: parseInt(formData.stock),
      rating: 4.5,
      reviews: Math.floor(Math.random() * 100) + 10,
      isNew: formData.isNew,
      isTrending: formData.isTrending,
      isSale: formData.isSale,
    };

    try {
      if (editingProduct) {
        const productId = editingProduct._id || editingProduct.id;
        if (!productId) {
          throw new Error('Product ID is missing');
        }
        await productsApi.update(productId, productData);
        toast({ title: "Home décor item updated successfully!" });
        // Dispatch global update event
        window.dispatchEvent(new CustomEvent("product_modified"));
      } else {
        await productsApi.create(productData);
        toast({ title: "Home décor item added successfully!" });
        // Dispatch global add event
        window.dispatchEvent(new CustomEvent("product_added"));
      }

      // Dispatch general products updated event
      window.dispatchEvent(new CustomEvent("products_updated"));
      await loadProducts();
      closeModal();
    } catch (error) {
      console.error('Failed to save product:', error);
      toast({ title: "Failed to save home décor item", variant: "destructive" });
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await uploadApi.uploadFile(file);
      setFormData({ ...formData, image: result.url });
      toast({ title: "Image uploaded successfully!" });
    } catch (error) {
      console.error('Upload failed:', error);
      toast({ title: "Image upload failed", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || "",
      image: product.image,
      subcategory: product.subcategory,
      colors: product.colors?.join(', ') || "",
      sizes: product.sizes?.join(', ') || "",
      details: product.details?.join(', ') || "",
      stock: product.stock?.toString() || "0",
      isNew: product.isNew || false,
      isTrending: product.isTrending || false,
      isSale: product.isSale || false,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (productId) => {
    if (!productId) {
      toast({ title: "Product ID is missing", variant: "destructive" });
      return;
    }
    
    if (confirm("Are you sure you want to delete this home décor item?")) {
      try {
        await productsApi.delete(productId);
        await loadProducts();
        toast({ title: "Home décor item deleted successfully!" });
        
        // Dispatch global delete events
        window.dispatchEvent(new CustomEvent("product_deleted"));
        window.dispatchEvent(new CustomEvent("products_updated"));
      } catch (error) {
        console.error('Failed to delete product:', error);
        toast({ title: "Failed to delete home décor item", variant: "destructive" });
      }
    }
  };

  const openModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      originalPrice: "",
      image: "",
      subcategory: "furniture",
      colors: "",
      sizes: "",
      details: "",
      stock: "",
      isNew: false,
      isTrending: false,
      isSale: false,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
                  Home Décor Management
                </h1>
                <p className="text-muted-foreground">
                  Manage home décor items - furniture, lighting, textiles, kitchen, and decor
                </p>
              </div>
              <Button onClick={openModal} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Home Décor Item
              </Button>
            </div>
          </motion.div>

          <div className="bg-cream p-8 rounded-sm">
            <div className="mb-6">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Home Décor Products ({products.length})
              </h2>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product._id || product.id} className="bg-background p-6 rounded-sm border border-border">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-sm mb-4"
                    />
                    <h3 className="font-medium text-foreground mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2 capitalize">
                      {product.subcategory}
                    </p>
                    <p className="text-lg font-medium text-foreground mb-4">
                      ₹{product.price.toLocaleString('en-IN')}
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </p>
                    <div className="flex gap-1 mb-4">
                      {product.isNew && <span className="text-xs bg-gold text-primary px-2 py-0.5 rounded">New</span>}
                      {product.isTrending && <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded">Trending</span>}
                      {product.isSale && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded">Sale</span>}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(product)}
                        className="flex-1"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(product._id || product.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No home décor products yet.</p>
                <Button onClick={openModal}>Add First Home Décor Item</Button>
              </div>
            )}
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-background rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-2xl">
                      {editingProduct ? "Edit" : "Add"} Home Décor Item
                    </h3>
                    <Button variant="ghost" size="icon" onClick={closeModal}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Product Name</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="subcategory">Subcategory</Label>
                        <select
                          id="subcategory"
                          value={formData.subcategory}
                          onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                          className="w-full p-2 border border-border rounded-sm"
                        >
                          {subcategories.map(sub => (
                            <option key={sub} value={sub}>{sub.charAt(0).toUpperCase() + sub.slice(1)}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="price">Price (₹)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="originalPrice">Original Price (₹)</Label>
                        <Input
                          id="originalPrice"
                          type="number"
                          value={formData.originalPrice}
                          onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="stock">Stock</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={formData.stock}
                          onChange={(e) => setFormData({...formData, stock: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="image">Product Image</Label>
                      <div className="space-y-2">
                        <Input
                          id="image"
                          value={formData.image}
                          onChange={(e) => setFormData({...formData, image: e.target.value})}
                          placeholder="Enter image URL"
                        />
                        <div className="text-center text-sm text-muted-foreground">OR</div>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          disabled={isUploading}
                          className="cursor-pointer"
                        />
                        {isUploading && (
                          <div className="text-sm text-muted-foreground">Uploading...</div>
                        )}
                        {formData.image && (
                          <img
                            src={formData.image}
                            alt="Preview"
                            className="w-32 h-32 object-cover rounded border"
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="colors">Colors (comma separated)</Label>
                        <Input
                          id="colors"
                          value={formData.colors}
                          onChange={(e) => setFormData({...formData, colors: e.target.value})}
                          placeholder="White, Beige, Grey"
                        />
                      </div>
                      <div>
                        <Label htmlFor="sizes">Dimensions (comma separated, if applicable)</Label>
                        <Input
                          id="sizes"
                          value={formData.sizes}
                          onChange={(e) => setFormData({...formData, sizes: e.target.value})}
                          placeholder="Small, Medium, Large"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="details">Details (comma separated)</Label>
                      <Input
                        id="details"
                        value={formData.details}
                        onChange={(e) => setFormData({...formData, details: e.target.value})}
                        placeholder="Handcrafted, Premium materials, Easy to clean"
                      />
                    </div>

                    {/* Product Status Checkboxes */}
                    <div className="grid grid-cols-3 gap-4 p-4 bg-background border border-border rounded-sm">
                      <div className="flex items-center space-x-2">
                        <input 
                          type="checkbox" 
                          id="isNew" 
                          checked={formData.isNew}
                          onChange={(e) => setFormData({...formData, isNew: e.target.checked})}
                          className="rounded border-border"
                        />
                        <Label htmlFor="isNew" className="text-sm font-medium">New Arrival (Show in Hero)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input 
                          type="checkbox" 
                          id="isTrending" 
                          checked={formData.isTrending}
                          onChange={(e) => setFormData({...formData, isTrending: e.target.checked})}
                          className="rounded border-border"
                        />
                        <Label htmlFor="isTrending" className="text-sm font-medium">Trending</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input 
                          type="checkbox" 
                          id="isSale" 
                          checked={formData.isSale}
                          onChange={(e) => setFormData({...formData, isSale: e.target.checked})}
                          className="rounded border-border"
                        />
                        <Label htmlFor="isSale" className="text-sm font-medium">On Sale</Label>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button type="submit" className="flex-1">
                        {editingProduct ? "Update" : "Add"} Home Décor Item
                      </Button>
                      <Button type="button" variant="outline" onClick={closeModal}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminHomeDecor;