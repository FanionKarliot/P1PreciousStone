import { Route, Routes } from "react-router-dom";
import PublicRoutes from "./public/PublicRoutes";
import AuthRoutes from "./auth/AuthRoutes";
import { AuthentificationSecurity } from "../security/auth/AuthentificationSecurity";
import DashboardRoutes from "./dashboard/DashboardRoutes";

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route element={<AuthentificationSecurity />}>
          {PublicRoutes()}

          {AuthRoutes()}

          {DashboardRoutes()}
        </Route>
      </Routes>
    </>
  );
}

export default AppRoutes;
