import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";

export function AuthSecurity() {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (isAuthenticated && token && user) {
        return <Outlet />
    }else {
        localStorage.removeItem("isAuthenticated")
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        return <Navigate to={ROUTES.PUBLIC.HOME.path} replace />;
    }
}