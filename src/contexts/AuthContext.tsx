import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("shopmini-user");
    return savedUser ? JSON.parse(savedUser) as User : null;
  });

  function login(username: string, password: string) {
    if (password !== "123456") {
      return false;
    }
    const newUser = { username };
    setUser(newUser);
    localStorage.setItem("shopmini-user", JSON.stringify(newUser));
    return true;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("shopmini-user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth phải được dùng bên trong AuthProvider");
  }
  return context;
}