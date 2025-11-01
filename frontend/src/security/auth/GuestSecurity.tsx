import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";

function GuestSecurity() {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (isAuthenticated && token && user) {
        return <Navigate to={ROUTES.PUBLIC.HOME.path} replace />;
    }else {
        localStorage.removeItem("isAuthenticated")
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        return <Outlet />
    }
}

export default GuestSecurity