import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role?: "admin" | "customer";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("luxora_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check stored users
    const storedUsers = JSON.parse(localStorage.getItem("luxora_users") || "[]");
    const foundUser = storedUsers.find(
      (u: any) => u.email === email && u.password === password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    const userData: User = {
      id: foundUser.id,
      email: foundUser.email,
      name: foundUser.name,
      avatar: foundUser.avatar,
      role: foundUser.role || "customer",
    };

    setUser(userData);
    localStorage.setItem("luxora_user", JSON.stringify(userData));
  };

  const signup = async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user already exists
    const storedUsers = JSON.parse(localStorage.getItem("luxora_users") || "[]");
    const existingUser = storedUsers.find((u: any) => u.email === email);

    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Create new user
    // First user is automatically admin
    const isFirstUser = storedUsers.length === 0;
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In production, this should be hashed on the backend
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=C9A86A&color=fff`,
      role: isFirstUser ? "admin" : "customer",
    };

    storedUsers.push(newUser);
    localStorage.setItem("luxora_users", JSON.stringify(storedUsers));

    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      avatar: newUser.avatar,
      role: newUser.role,
    };

    setUser(userData);
    localStorage.setItem("luxora_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("luxora_user");
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem("luxora_user", JSON.stringify(updatedUser));

    // Update in users list
    const storedUsers = JSON.parse(localStorage.getItem("luxora_users") || "[]");
    const userIndex = storedUsers.findIndex((u: any) => u.id === user.id);
    if (userIndex !== -1) {
      storedUsers[userIndex] = { ...storedUsers[userIndex], ...data };
      localStorage.setItem("luxora_users", JSON.stringify(storedUsers));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
