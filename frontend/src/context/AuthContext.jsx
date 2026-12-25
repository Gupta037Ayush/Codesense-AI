
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Fetch currently authenticated user
  const refreshUser = useCallback(async () => {
    try {
      const response = await api.get("/auth/me");

      if (response.data.success) {
        setUser(response.data.user);
        return response.data.user;
      }

      setUser(null);
      return null;
    } catch (error) {
      setUser(null);
      return null;
    }
  }, []);

  // Check authentication when application loads
  useEffect(() => {
    const checkAuth = async () => {
      setAuthLoading(true);
      await refreshUser();
      setAuthLoading(false);
    };

    checkAuth();
  }, [refreshUser]);

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
    }
  };

  const value = {
    user,
    setUser,
    authLoading,
    refreshUser,
    logout,
    isAuthenticated: Boolean(user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}
