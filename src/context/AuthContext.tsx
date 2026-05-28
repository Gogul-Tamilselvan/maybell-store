import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

// Simulated user store (in-memory for demo)
const mockUsers: Array<User & { password: string }> = [
  { id: "1", name: "Shreya Iyer", email: "shreya@example.com", phone: "9876543210", password: "password123" },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    // Simulate async API call
    await new Promise((r) => setTimeout(r, 600));
    const found = mockUsers.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _p, ...userData } = found;
      setUser(userData);
      return { success: true };
    }
    return { success: false, error: "Invalid email or password." };
  }, []);

  const signup = useCallback(
    async (name: string, email: string, phone: string, password: string) => {
      await new Promise((r) => setTimeout(r, 600));
      const exists = mockUsers.find((u) => u.email === email);
      if (exists) return { success: false, error: "An account with this email already exists." };
      const newUser: User & { password: string } = {
        id: String(mockUsers.length + 1),
        name,
        email,
        phone,
        password,
      };
      mockUsers.push(newUser);
      const { password: _p, ...userData } = newUser;
      setUser(userData);
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
