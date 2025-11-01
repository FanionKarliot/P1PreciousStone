import { Route } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";
import UserProviderWrapper from "../../contexts/user/UserProviderWrapper";
import { AuthSecurity } from "../../security/auth/AuthSecurity";
import Dashboard from "../../pages/dashboard/Dashboard";

function DashboardRoutes() {
  return (
    <>
      <Route element={<UserProviderWrapper />}>
        <Route element={<AuthSecurity />}>
          <Route
            path={ROUTES.DASHBORD.DASHBOARD.path}
            element={<Dashboard />}
          ></Route>
        </Route>
      </Route>
    </>
  );
}

export default DashboardRoutes;
