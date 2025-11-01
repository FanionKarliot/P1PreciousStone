import { Outlet } from "react-router-dom";
import { AuthProvider } from "./AuthContext";

function AuthProviderWrapper() {
  return (
    <AuthProvider>
      <Outlet /> {/* rend les sous-routes ici */}
    </AuthProvider>
  );
}

export default AuthProviderWrapper;