import { createContext, useContext, useEffect, useState, useMemo } from "react";
import type { ReactNode } from "react";
import api from "../../api/api";

interface User {
  _id: string;
  email: string;
  username: string;
  googleId: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: async () => {},
  logout: () => {},
  loading: true,
});

const backendURL = import.meta.env.VITE_BACKEND_URL;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("accessToken")
  );
  const [loading, setLoading] = useState(true);

  const fetchUser = async (authToken: string) => {
    try {
      const res = await api.get(`${backendURL}/api/auth/profile`, {
        headers: { Authorization: `Bearer ${authToken}` },
        withCredentials: true,
      });
      setUser(res.data.user);
    } catch (err) {
      console.error("Invalid or expired token:", err);
      logout(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (newToken: string) => {
    localStorage.setItem("accessToken", newToken);
    setToken(newToken);
    setLoading(true);

    await fetchUser(newToken);
  };

  const logout = (shouldClearToken: boolean = true) => {
    if (shouldClearToken) localStorage.removeItem("accessToken");
    setUser(null);
    setToken(null);
    setLoading(false);
  };

  const value = useMemo(
    () => ({ user, token, login, logout, loading }),
    [user, token, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
