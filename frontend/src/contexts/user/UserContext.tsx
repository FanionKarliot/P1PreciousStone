import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { User } from "../../types/User";
import { getUserAuth } from "../../service/user/user";

interface UserContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  error: string | null;
  isLoading: boolean;
  userAuth: () => Promise<void>;
}

// contexte avec type générique
const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser doit être utilisé dans un AuthProvider");
  }

  return context;
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Charger l'utilisateur depuis le localStorage au démarrage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const userAuth = async () => {
    setIsLoading(true);

    try {
      const response = await getUserAuth();

      const userAuth = response.data.user;

      setUser(userAuth);
      setIsAuthenticated(true);
    } catch (err: any) {
      const error = err.response?.data;

      setError(error.error || "non connexion");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: UserContextType = {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    userAuth
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
};
