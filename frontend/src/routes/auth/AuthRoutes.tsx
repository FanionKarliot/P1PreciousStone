import { Route } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";
import Register from "../../pages/auth/Register";
import AuthProviderWrapper from "../../contexts/auth/AuthProviderWrapper";
import Login from "../../pages/auth/Login";
import GuestSecurity from "../../security/auth/GuestSecurity";

function AuthRoutes() {
    return (
        <>
        <Route element={<AuthProviderWrapper />}>
        <Route element={<GuestSecurity />}>
            <Route path={ROUTES.AUTH.REGISTER.path} element={<Register />}></Route>
            <Route path={ROUTES.AUTH.LOGIN.path} element={<Login />}></Route>
        </Route>
        </Route>
        </>
    )
}

export default AuthRoutes;