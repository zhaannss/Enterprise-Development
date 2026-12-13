import { createContext, useContext, useMemo, useState } from "react";
import { authApi, setAccessToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async ({ login: name, password }) => {
    const response = await authApi.login({ username: name, password });
    setAccessToken(response.data.accessToken);
    try {
      const me = await authApi.me();
      const role = (me.data.authorities || [])
        .find((item) => item === "ROLE_SENIOR" || item === "ROLE_JUNIOR")
        ?.replace("ROLE_", "") || "JUNIOR";
      const nextUser = { username: me.data.username, role, expiresIn: response.data.expiresIn };
      setUser(nextUser);
      return nextUser;
    } catch (err) {
      setAccessToken(null);
      throw err;
    }
  };

  const register = async ({ username, email, password }) => {
    await authApi.register({ username, email, password });
  };

  const logout = () => {
    setAccessToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
