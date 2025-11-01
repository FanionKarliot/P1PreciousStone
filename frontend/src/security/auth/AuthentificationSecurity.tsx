import { Outlet } from "react-router-dom";

export function AuthentificationSecurity() {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!isAuthenticated || !token || !user) {
        localStorage.removeItem("isAuthenticated")
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        return <Outlet />
    }else {
        return <Outlet />
    }
}