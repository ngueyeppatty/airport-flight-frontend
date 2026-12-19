import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const SUPER_ADMIN = {
  email: "superadmin@skyvista.com",
  password: "Admin123!",
  name: "Super Admin",
  role: "super_admin",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("skyvista_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    if (email === SUPER_ADMIN.email && password === SUPER_ADMIN.password) {
      const loggedIn = {
        name: SUPER_ADMIN.name,
        email: SUPER_ADMIN.email,
        role: SUPER_ADMIN.role,
      };
      setUser(loggedIn);
      localStorage.setItem("skyvista_user", JSON.stringify(loggedIn));
      return { ok: true };
    }
    return { ok: false, message: "Invalid email or password" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("skyvista_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);