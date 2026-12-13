import { createContext, useContext, useMemo, useState } from "react";
import { authApi } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("authUser");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async ({ email, password }) => {
    const response = await authApi.login({ email, password });
    localStorage.setItem("authToken", response.data.accessToken);
    const me = await authApi.me();
    const role = (me.data.authorities || [])
      .find((item) => item === "ROLE_SENIOR" || item === "ROLE_JUNIOR")
      ?.replace("ROLE_", "") || "JUNIOR";
    const nextUser = { email: me.data.email, role };
    localStorage.setItem("authUser", JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const register = async ({ email, password }) => {
    await authApi.register({ email, password });
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    setUser(null);
  };

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
