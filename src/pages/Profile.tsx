import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { User, Mail, LogOut, ShoppingBag, Heart, Settings } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const Profile = () => {
  const { user, logout, updateProfile, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  // Read tab from URL parameter
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && ["profile", "orders", "wishlist", "settings"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleSave = () => {
    updateProfile({ name, email });
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  return (
    <Layout>
      <div className="min-h-screen pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
                My Account
              </p>
              <h1 className="font-serif text-4xl md:text-5xl text-foreground">
                Profile
              </h1>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar */}
              <motion.div variants={fadeInUp} className="lg:col-span-1">
                <div className="bg-cream p-6 rounded-sm">
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 bg-gold rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden">
                      {user?.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="h-12 w-12 text-primary-foreground" />
                      )}
                    </div>
                    <h2 className="font-serif text-2xl text-foreground mb-1">
                      {user?.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTab("profile")}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-background rounded-sm transition-colors ${
                        activeTab === "profile"
                          ? "bg-background text-gold font-medium"
                          : "text-foreground"
                      }`}
                    >
                      <User className="h-5 w-5" />
                      <span>Profile Settings</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-background rounded-sm transition-colors ${
                        activeTab === "orders"
                          ? "bg-background text-gold font-medium"
                          : "text-foreground"
                      }`}
                    >
                      <ShoppingBag className="h-5 w-5" />
                      <span>Order History</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("wishlist")}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-background rounded-sm transition-colors ${
                        activeTab === "wishlist"
                          ? "bg-background text-gold font-medium"
                          : "text-foreground"
                      }`}
                    >
                      <Heart className="h-5 w-5" />
                      <span>Wishlist</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("settings")}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-background rounded-sm transition-colors ${
                        activeTab === "settings"
                          ? "bg-background text-gold font-medium"
                          : "text-foreground"
                      }`}
                    >
                      <Settings className="h-5 w-5" />
                      <span>Settings</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-background rounded-sm transition-colors text-red-600"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Main Content */}
              <motion.div variants={fadeInUp} className="lg:col-span-2">
                {/* Profile Settings Tab */}
                {activeTab === "profile" && (
                  <div className="bg-cream p-8 rounded-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="font-serif text-2xl text-foreground">
                        Personal Information
                      </h2>
                      {!isEditing ? (
                        <Button
                          variant="goldOutline"
                          size="sm"
                          onClick={() => setIsEditing(true)}
                        >
                          Edit Profile
                        </Button>
                      ) : (
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setIsEditing(false);
                              setName(user?.name || "");
                              setEmail(user?.email || "");
                            }}
                          >
                            Cancel
                          </Button>
                          <Button variant="gold" size="sm" onClick={handleSave}>
                            Save Changes
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      <div>
                        <Label htmlFor="profileName" className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Full Name
                        </Label>
                        <Input
                          id="profileName"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          disabled={!isEditing}
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="profileEmail" className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          Email Address
                        </Label>
                        <Input
                          id="profileEmail"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={!isEditing}
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Order History Tab */}
                {activeTab === "orders" && (
                  <div className="bg-cream p-8 rounded-sm">
                    <h2 className="font-serif text-2xl text-foreground mb-6">
                      Order History
                    </h2>
                    <div className="text-center py-12">
                      <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        You haven't placed any orders yet
                      </p>
                      <Button variant="gold" onClick={() => navigate("/new-arrivals")}>
                        Start Shopping
                      </Button>
                    </div>
                  </div>
                )}

                {/* Wishlist Tab */}
                {activeTab === "wishlist" && (
                  <div className="bg-cream p-8 rounded-sm">
                    <h2 className="font-serif text-2xl text-foreground mb-6">
                      My Wishlist
                    </h2>
                    <div className="text-center py-12">
                      <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        Your wishlist is empty
                      </p>
                      <Button variant="gold" onClick={() => navigate("/new-arrivals")}>
                        Discover Products
                      </Button>
                    </div>
                  </div>
                )}

                {/* Settings Tab */}
                {activeTab === "settings" && (
                  <div className="bg-cream p-8 rounded-sm">
                    <h2 className="font-serif text-2xl text-foreground mb-8">
                      Account Settings
                    </h2>
                    <div className="space-y-6">
                      <div className="border-b border-border pb-6">
                        <h3 className="font-medium text-foreground mb-2">
                          Email Notifications
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Manage your email preferences
                        </p>
                        <div className="space-y-3">
                          <label className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-sm">Order updates</span>
                          </label>
                          <label className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-sm">New arrivals</span>
                          </label>
                          <label className="flex items-center gap-3">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm">Promotional emails</span>
                          </label>
                        </div>
                      </div>

                      <div className="border-b border-border pb-6">
                        <h3 className="font-medium text-foreground mb-2">
                          Privacy
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Control your privacy settings
                        </p>
                        <div className="space-y-3">
                          <label className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-sm">Show profile to other users</span>
                          </label>
                          <label className="flex items-center gap-3">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-sm">Allow personalized recommendations</span>
                          </label>
                        </div>
                      </div>

                      <div className="pt-2">
                        <h3 className="font-medium text-foreground mb-2 text-red-600">
                          Danger Zone
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Irreversible actions
                        </p>
                        <Button
                          variant="outline"
                          className="border-red-600 text-red-600 hover:bg-red-50"
                          onClick={() => {
                            if (
                              confirm(
                                "Are you sure you want to delete your account? This action cannot be undone."
                              )
                            ) {
                              toast.error("Account deletion is not available in demo mode");
                            }
                          }}
                        >
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
