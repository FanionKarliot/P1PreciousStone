import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { login, register } from "../../service/auth/auth";
import type { User } from "../../types/User";
import type { RegisterData } from "../../types/RegisterData";
import type { LoginData } from "../../types/LoginData";

// ✅ Type du contexte d’authentification
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  error_name: string | null;
  error_email: string | null;
  error_password: string | null;
  isAuthenticated: boolean;
  registerUser: (
    userData: RegisterData
  ) => Promise<{ success: boolean; data?: any; error?: string }>;
  loginUser: (data: LoginData) => Promise<{ success: boolean }>; // tu pourras typer "credentials" plus tard
  logout: () => void;
  clearError: () => void;
}

// ✅ Crée le contexte avec type générique
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ✅ Hook personnalisé pour accéder facilement au contexte
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
};

// ✅ Provider du contexte
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [error_name, setErrorName] = useState<string | null>(null);
  const [error_email, setErrorEmail] = useState<string | null>(null);
  const [error_password, setErrorPassword] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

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

  const clearError = () => {
    setError(null);
    setErrorName(null);
    setErrorEmail(null);
    setErrorPassword(null);
  };

  const registerUser = async (data: RegisterData) => {
    clearError();

    try {
      setIsLoading(true);
      const response = await register(data);

      // const { user: userResponse, token: userToken } = response.data;
      const userResponse = response.data.user;
      const userToken = response.data.token;

      setUser(userResponse);
      setToken(userToken);
      setIsAuthenticated(true);

      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("token", userToken);
      localStorage.setItem("user", JSON.stringify(userResponse));

      return { success: true };
    } catch (err: any) {
      //l’erreur générée par la fonction register(data)
      const errors = err.response?.data; //?. s’appelle optional chaining

      // Gestion des erreurs champ par champ
      setErrorName(errors?.error_name?.[0] || null); //On accède au premier élément du tableau ["Le nom est obligatoire."]
      setErrorEmail(errors?.error_email?.[0] || null); //Si tout ça vaut undefined (aucune erreur), mets null à la place
      setErrorPassword(errors?.error_password?.[0] || null);

      // Message général
      setError(errors?.message || "Erreur lors de l'inscription");

      return { success: false, error: errors?.message };
    } finally {
      setIsLoading(false);
    }
  };

  const loginUser = async (data: LoginData) => {
    clearError();
    setIsLoading(true);

    try {
      const response = await login(data);

      // ✅ Récupération des données renvoyées par le backend
      const userResponse = response.data.user;
      const userToken = response.data.token;

      // ✅ Mise à jour du state global
      setUser(userResponse);
      setToken(userToken);
      setIsAuthenticated(true);

      // ✅ Stockage local
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("token", userToken);
      localStorage.setItem("user", JSON.stringify(userResponse));

      return { success: true };
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error ||
        "Erreur de connexion";

      setError(errorMessage);

      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Déconnexion
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    setError(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // ✅ Valeur du contexte
  const value: AuthContextType = {
    user,
    token,
    isLoading,
    error_name,
    error_email,
    error_password,
    error,
    isAuthenticated,
    registerUser,
    loginUser,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
