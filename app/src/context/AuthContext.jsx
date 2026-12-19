import { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("skyvista_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, ...userData } = response.data;
      
      localStorage.setItem("skyvista_token", token);
      localStorage.setItem("skyvista_user", JSON.stringify(userData));
      
      setUser(userData);
      return { ok: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Invalid email or password";
      return { ok: false, message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      await api.post("/auth/register", { name, email, password });
      return { ok: true };
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      return { ok: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("skyvista_token");
    localStorage.removeItem("skyvista_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);